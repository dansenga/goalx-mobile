import React, { useState } from 'react';
import {
  View,
  FlatList,
  Text,
  Alert,
  Pressable,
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
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import type { Skill } from '../data/db';
import { modalStyles, styles } from '../components/skills/skillsStyles';
import { useTranslation } from '../i18n';

const SKILL_COLORS = [
  '#60a5fa',
  '#7c5cfc',
  '#2dd49a',
  '#fbbf24',
  '#f87171',
  '#f472b6',
  '#fb923c',
  '#22d3ee',
];

const SKILL_ICONS = ['📚', '💻', '🎨', '🧠', '🗣️', '🏋️', '🎸', '📈', '⚡', '🧪'];

export default function SkillsScreen() {
  const { t } = useTranslation();
  const skills = useAppStore((s) => s.skills);
  const addSkill = useAppStore((s) => s.addSkill);
  const updateSkill = useAppStore((s) => s.updateSkill);
  const deleteSkill = useAppStore((s) => s.deleteSkill);
  const addSkillXP = useAppStore((s) => s.addSkillXP);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const totalSkillXP = skills.reduce((sum, skill) => sum + skill.xp, 0);
  const highestLevel = skills.reduce((highest, skill) => Math.max(highest, skill.level), 0);

  const handleAddXP = (skillId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    addSkillXP(skillId, 25);
  };

  const handleDeleteSkill = (skillId: string) => {
    Alert.alert(t('Delete Skill'), t('Are you sure?'), [
      { text: t('Cancel'), style: 'cancel' },
      {
        text: t('Delete'),
        style: 'destructive',
        onPress: () => {
          deleteSkill(skillId);
          setModalVisible(false);
          setEditingSkill(null);
        },
      },
    ]);
  };

  const renderSkill = ({ item, index }: { item: Skill; index: number }) => {
    const xpNeeded = Math.max(100, item.level * 100);
    const progress = Math.max(0, Math.min(100, (item.xp / xpNeeded) * 100));

    return (
      <Animated.View entering={FadeInDown.duration(220).delay(Math.min(index, 6) * 28)}>
        <Card
          onPress={() => {
            setEditingSkill(item);
            setModalVisible(true);
          }}
          variant="default"
          style={styles.skillCard}
          contentStyle={styles.skillCardContent}
        >
          <View style={styles.skillHeader}>
            <View
              style={[
                styles.skillIconWrapper,
                { backgroundColor: `${item.color}1E`, borderColor: `${item.color}40` },
              ]}
            >
              <Text style={styles.skillIcon}>{item.icon}</Text>
            </View>
            <View style={styles.skillInfo}>
              <Text style={styles.skillName} numberOfLines={1}>
                {item.name}
              </Text>
              <View style={styles.levelRow}>
                <View style={[styles.levelPill, { backgroundColor: `${item.color}1E` }]}>
                  <Text style={[styles.skillLevel, { color: item.color }]}>
                    {t('Level')} {item.level}
                  </Text>
                </View>
                <Text style={styles.categoryLabel}>{t(item.category)}</Text>
              </View>
            </View>
            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                handleAddXP(item.id);
              }}
              style={({ pressed }) => [
                styles.xpGainButton,
                { backgroundColor: `${item.color}1C`, borderColor: `${item.color}45` },
                pressed && styles.pressed,
              ]}
              hitSlop={6}
            >
              <Feather name="plus" size={13} color={item.color} />
              <Text style={[styles.xpGainText, { color: item.color }]}>25 XP</Text>
            </Pressable>
          </View>

          {item.description ? (
            <Text style={styles.skillDescription} numberOfLines={2}>
              {item.description}
            </Text>
          ) : null}

          <View style={styles.skillProgress}>
            <ProgressBar
              progress={progress}
              color={item.color}
              height={8}
              style={styles.progressBar}
            />
            <View style={styles.progressRow}>
              <Text style={styles.progressText}>
                {item.xp} / {xpNeeded} XP
              </Text>
              <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
            </View>
          </View>

          <View style={styles.skillFooter}>
            <Text style={styles.nextLevelHint}>
              {Math.max(0, xpNeeded - item.xp)} XP {t('to next level')}
            </Text>
            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                handleDeleteSkill(item.id);
              }}
              style={styles.deleteButton}
              hitSlop={10}
            >
              <Feather name="trash-2" size={16} color={colors.text.muted} />
            </Pressable>
          </View>
        </Card>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={skills}
        renderItem={renderSkill}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.topActionRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>{t('Reflect and grow').toUpperCase()}</Text>
                <Text style={styles.subtitle}>{t('Level up your abilities')}</Text>
              </View>
              <Button
                title={t('Add Skill')}
                onPress={() => {
                  setEditingSkill(null);
                  setModalVisible(true);
                }}
                variant="primary"
                size="sm"
                icon={<Feather name="plus" size={15} color="#fff" />}
              />
            </View>

            {skills.length > 0 ? (
              <Card variant="default" contentStyle={styles.summaryContent}>
                <View style={styles.summaryRow}>
                  <View style={styles.summaryMetric}>
                    <View style={[styles.summaryIcon, { backgroundColor: colors.accent.soft }]}>
                      <Feather name="trending-up" size={18} color={colors.accent.primary} />
                    </View>
                    <View>
                      <AnimatedNumber value={skills.length} style={styles.summaryValue} />
                      <Text style={styles.summaryLabel}>{t('Skills')}</Text>
                    </View>
                  </View>

                  <View style={styles.summaryDivider} />

                  <View style={styles.summaryMetric}>
                    <View
                      style={[styles.summaryIcon, { backgroundColor: colors.accent.warningSoft }]}
                    >
                      <Feather name="zap" size={18} color={colors.accent.warning} />
                    </View>
                    <View>
                      <AnimatedNumber value={totalSkillXP} style={styles.summaryValue} />
                      <Text style={styles.summaryLabel}>{t('Total XP')}</Text>
                    </View>
                  </View>

                  <View style={styles.levelChip}>
                    <Text style={styles.levelChipText}>
                      {t('Level')} {highestLevel}
                    </Text>
                  </View>
                </View>
              </Card>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="trending-up"
            title={t('No skills yet')}
            description={t('Track your learning progress')}
            actionLabel={t('Add Skill')}
            onAction={() => setModalVisible(true)}
          />
        }
      />

      <SkillModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingSkill(null);
        }}
        skill={editingSkill}
        onDelete={editingSkill ? () => handleDeleteSkill(editingSkill.id) : undefined}
        onSave={(skillData) => {
          if (editingSkill) {
            updateSkill(editingSkill.id, skillData);
          } else {
            addSkill({
              name: skillData.name ?? '',
              icon: skillData.icon ?? '📚',
              category: skillData.category ?? 'General',
              color: skillData.color ?? SKILL_COLORS[0],
              description: skillData.description ?? '',
              level: 1,
              xp: 0,
            });
          }
          setModalVisible(false);
          setEditingSkill(null);
        }}
      />
    </View>
  );
}

interface SkillModalProps {
  visible: boolean;
  onClose: () => void;
  skill: Skill | null;
  onSave: (skillData: Partial<Skill>) => void;
  onDelete?: () => void;
}

function SkillModal({ visible, onClose, skill, onSave, onDelete }: SkillModalProps) {
  const { t } = useTranslation();
  const [name, setName] = useState(skill?.name || '');
  const [description, setDescription] = useState(skill?.description || '');
  const [category, setCategory] = useState(skill?.category || 'General');
  const [icon, setIcon] = useState(skill?.icon || '📚');
  const [color, setColor] = useState(skill?.color || SKILL_COLORS[0]);

  React.useEffect(() => {
    if (visible) {
      setName(skill?.name || '');
      setDescription(skill?.description || '');
      setCategory(skill?.category || 'General');
      setIcon(skill?.icon || '📚');
      setColor(skill?.color || SKILL_COLORS[Math.floor(Math.random() * SKILL_COLORS.length)]);
    }
  }, [visible, skill]);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      description: description.trim(),
      category: category.trim() || 'General',
      icon,
      color,
    });
  };

  return (
    <Modal
      visible={visible}
      onClose={onClose}
      variant="bottomSheet"
      title={t(skill ? 'Edit Skill' : 'New Skill')}
    >
      <View style={modalStyles.container}>
        <Input
          label={t('Skill Name')}
          placeholder={t('Enter skill name...')}
          value={name}
          onChangeText={setName}
          autoFocus
        />
        <Input
          label={t('Description (optional)')}
          placeholder={t('Add a description...')}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={2}
          inputStyle={{ minHeight: 60, textAlignVertical: 'top' }}
        />
        <Input
          label={t('Category')}
          placeholder={t('e.g., Programming, Design...')}
          value={category}
          onChangeText={setCategory}
        />

        <Text style={modalStyles.label}>{t('Choose an Icon')}</Text>
        <View style={modalStyles.iconRow}>
          {SKILL_ICONS.map((em) => (
            <Pressable
              key={em}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setIcon(em);
              }}
              style={[
                modalStyles.iconBtn,
                icon === em && { borderColor: color, backgroundColor: `${color}1C` },
              ]}
            >
              <Text style={{ fontSize: 20 }}>{em}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={modalStyles.label}>{t('Color')}</Text>
        <View style={modalStyles.colorContainer}>
          {SKILL_COLORS.map((c) => (
            <Pressable
              key={c}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setColor(c);
              }}
              style={[
                modalStyles.colorButton,
                { backgroundColor: c },
                color === c && modalStyles.colorButtonActive,
              ]}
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
            title={t(skill ? 'Save Changes' : 'Create Skill')}
            onPress={handleSave}
            variant="primary"
            disabled={!name.trim()}
            style={modalStyles.button}
          />
        </View>
      </View>
    </Modal>
  );
}
