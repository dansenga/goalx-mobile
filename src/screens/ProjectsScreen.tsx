import React, { useMemo, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  Alert,
  Pressable,
  ScrollView,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import { Chip } from '../components/ui/Chip';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import type { Project, ProjectStatus } from '../data/db';
import { modalStyles, styles } from '../components/projects/projectsStyles';
import { useTranslation } from '../i18n';

const PROJECT_STATUSES: ProjectStatus[] = ['planning', 'active', 'paused', 'completed'];

function getStatusColor(status: ProjectStatus): string {
  switch (status) {
    case 'planning':
      return colors.accent.info;
    case 'active':
      return colors.accent.success;
    case 'paused':
      return colors.accent.warning;
    case 'completed':
      return colors.accent.primary;
  }
}

export default function ProjectsScreen() {
  const { t } = useTranslation();
  const projects = useAppStore((s) => s.projects);
  const addProject = useAppStore((s) => s.addProject);
  const updateProject = useAppStore((s) => s.updateProject);
  const deleteProject = useAppStore((s) => s.deleteProject);
  const completeProject = useAppStore((s) => s.completeProject);

  const [filter, setFilter] = useState<'all' | ProjectStatus>('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const activeCount = projects.filter((project) => project.status === 'active').length;
  const completedCount = projects.filter((project) => project.status === 'completed').length;
  const overallProgress = projects.length
    ? Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / projects.length)
    : 0;

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => p.status === filter);
  }, [projects, filter]);

  const handleStepProgress = (project: Project) => {
    if (project.status === 'completed') return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const next = Math.min(100, project.progress + 10);
    if (next >= 100) {
      completeProject(project.id);
    } else {
      updateProject(project.id, { progress: next });
    }
  };

  const handleDeleteProject = (projectId: string) => {
    Alert.alert(t('Delete Project'), t('Are you sure?'), [
      { text: t('Cancel'), style: 'cancel' },
      {
        text: t('Delete'),
        style: 'destructive',
        onPress: () => {
          deleteProject(projectId);
          setModalVisible(false);
          setEditingProject(null);
        },
      },
    ]);
  };

  const renderProject = ({ item, index }: { item: Project; index: number }) => {
    const statusColor = getStatusColor(item.status);
    return (
      <Animated.View entering={FadeInDown.duration(220).delay(Math.min(index, 6) * 28)}>
        <Card
          onPress={() => {
            setEditingProject(item);
            setModalVisible(true);
          }}
          variant="default"
          style={styles.projectCard}
          contentStyle={styles.projectCardContent}
        >
          <View style={styles.projectHeader}>
            <View style={[styles.projectIcon, { backgroundColor: `${statusColor}1A` }]}>
              <Feather name="folder" size={18} color={statusColor} />
            </View>
            <View style={styles.projectInfo}>
              <Text style={styles.projectTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.projectCategory} numberOfLines={1}>
                {t(item.category || 'Personal')}
              </Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: `${statusColor}1C` }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>
                {t(item.status.charAt(0).toUpperCase() + item.status.slice(1))}
              </Text>
            </View>
          </View>

          {item.description ? (
            <Text style={styles.projectDescription} numberOfLines={2}>
              {item.description}
            </Text>
          ) : null}

          <View style={styles.projectProgress}>
            <ProgressBar
              progress={item.progress}
              color={statusColor}
              height={8}
              style={styles.progressBar}
            />
            <Text style={styles.progressText}>{item.progress}%</Text>
          </View>

          {item.technologies.length > 0 ? (
            <View style={styles.techList}>
              {item.technologies.slice(0, 4).map((tech, idx) => (
                <View key={idx} style={styles.techBadge}>
                  <Text style={styles.techText}>{tech}</Text>
                </View>
              ))}
              {item.technologies.length > 4 ? (
                <Text style={styles.techMore}>+{item.technologies.length - 4}</Text>
              ) : null}
            </View>
          ) : null}

          <View style={styles.projectFooter}>
            <View style={styles.xpBadge}>
              <Feather name="zap" size={12} color={colors.accent.warning} />
              <Text style={styles.xpText}>+200 XP</Text>
            </View>
            {item.status !== 'completed' ? (
              <View style={styles.actionRow}>
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation();
                    handleStepProgress(item);
                  }}
                  style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}
                  hitSlop={6}
                >
                  <Text style={styles.stepText}>+10%</Text>
                </Pressable>
                <Button
                  title={t('Complete')}
                  onPress={() => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
                    completeProject(item.id);
                  }}
                  variant="primary"
                  size="sm"
                />
              </View>
            ) : (
              <View style={styles.completedPill}>
                <Feather name="check-circle" size={13} color={colors.accent.success} />
                <Text style={styles.completedText}>{t('Completed')}</Text>
              </View>
            )}
          </View>
        </Card>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProjects}
        renderItem={renderProject}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.topActionRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>{t('Build your future').toUpperCase()}</Text>
                <Text style={styles.subtitle}>{t('Move big ideas forward')}</Text>
              </View>
              <Button
                title={t('Add Project')}
                onPress={() => {
                  setEditingProject(null);
                  setModalVisible(true);
                }}
                variant="primary"
                size="sm"
                icon={<Feather name="plus" size={15} color="#fff" />}
              />
            </View>

            {projects.length > 0 ? (
              <Card variant="default" contentStyle={styles.summaryContent}>
                <View style={styles.summaryTop}>
                  <View>
                    <Text style={styles.summaryLabel}>{t('Overall Progress')}</Text>
                    <AnimatedNumber
                      value={overallProgress}
                      formatter={(n) => `${Math.round(n)}%`}
                      style={styles.summaryValue}
                    />
                  </View>
                  <View style={styles.summaryIcon}>
                    <Feather name="layers" size={19} color={colors.accent.info} />
                  </View>
                </View>
                <ProgressBar
                  progress={overallProgress}
                  color={colors.accent.info}
                  height={7}
                  style={styles.summaryProgress}
                />
                <View style={styles.summaryCounts}>
                  <Text style={styles.summaryCount}>
                    {activeCount} {t('active')}
                  </Text>
                  <Text style={styles.summaryCount}>
                    {completedCount} {t('completed')}
                  </Text>
                </View>
              </Card>
            ) : null}

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              <Chip
                label={t('All')}
                selected={filter === 'all'}
                onPress={() => setFilter('all')}
              />
              {PROJECT_STATUSES.map((s) => (
                <Chip
                  key={s}
                  label={t(s.charAt(0).toUpperCase() + s.slice(1))}
                  selected={filter === s}
                  color={getStatusColor(s)}
                  onPress={() => setFilter(s)}
                />
              ))}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="folder"
            title={t('No projects yet')}
            description={t('Start tracking your projects')}
            actionLabel={t('Add Project')}
            onAction={() => setModalVisible(true)}
          />
        }
      />

      <ProjectModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingProject(null);
        }}
        project={editingProject}
        onDelete={editingProject ? () => handleDeleteProject(editingProject.id) : undefined}
        onSave={(projectData) => {
          if (editingProject) {
            updateProject(editingProject.id, projectData);
          } else {
            addProject({
              title: projectData.title ?? '',
              description: projectData.description ?? '',
              category: projectData.category ?? 'Personal',
              status: projectData.status ?? 'active',
              technologies: [],
              progress: 0,
            });
          }
          setModalVisible(false);
          setEditingProject(null);
        }}
      />
    </View>
  );
}

interface ProjectModalProps {
  visible: boolean;
  onClose: () => void;
  project: Project | null;
  onSave: (projectData: Partial<Project>) => void;
  onDelete?: () => void;
}

function ProjectModal({ visible, onClose, project, onSave, onDelete }: ProjectModalProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState(project?.title || '');
  const [description, setDescription] = useState(project?.description || '');
  const [status, setStatus] = useState<ProjectStatus>(project?.status || 'active');
  const [category, setCategory] = useState(project?.category || 'Personal');

  React.useEffect(() => {
    if (visible) {
      setTitle(project?.title || '');
      setDescription(project?.description || '');
      setStatus(project?.status || 'active');
      setCategory(project?.category || 'Personal');
    }
  }, [visible, project]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      status,
      category,
    });
  };

  return (
    <Modal
      visible={visible}
      onClose={onClose}
      variant="bottomSheet"
      title={t(project ? 'Edit Project' : 'New Project')}
    >
      <View style={modalStyles.container}>
        <Input
          label={t('Project Title')}
          placeholder={t('Enter project title...')}
          value={title}
          onChangeText={setTitle}
          autoFocus
        />
        <Input
          label={t('Description (optional)')}
          placeholder={t('Add a description...')}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          inputStyle={{ minHeight: 74, textAlignVertical: 'top' }}
        />
        <Input
          label={t('Category')}
          placeholder={t('e.g., Work, Personal, Side Project...')}
          value={category}
          onChangeText={setCategory}
        />

        <Text style={modalStyles.label}>{t('Status')}</Text>
        <View style={modalStyles.chipWrap}>
          {PROJECT_STATUSES.map((s) => (
            <Chip
              key={s}
              label={t(s.charAt(0).toUpperCase() + s.slice(1))}
              selected={status === s}
              color={getStatusColor(s)}
              onPress={() => setStatus(s)}
            />
          ))}
        </View>

        <View style={modalStyles.buttons}>
          {onDelete ? (
            <Button
              title={t('Delete')}
              onPress={onDelete}
              variant="danger"
              style={modalStyles.button}
            />
          ) : (
            <Button
              title={t('Cancel')}
              onPress={onClose}
              variant="ghost"
              style={modalStyles.button}
            />
          )}
          <Button
            title={t(project ? 'Save Changes' : 'Create Project')}
            onPress={handleSave}
            variant="primary"
            disabled={!title.trim()}
            style={modalStyles.button}
          />
        </View>
      </View>
    </Modal>
  );
}
