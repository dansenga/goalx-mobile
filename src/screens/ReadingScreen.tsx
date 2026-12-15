import React, { useState, useMemo } from 'react';
import { View, FlatList, Text, Pressable, Alert, ScrollView } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Chip } from '../components/ui/Chip';
import AppModal from '../components/ui/Modal';
import ProgressBar from '../components/ui/ProgressBar';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import type { Book, BookStatus } from '../data/db';
import { styles } from '../components/reading/readingStyles';
import { useTranslation } from '../i18n';

type BookFilter = 'all' | BookStatus;

const FILTERS: { key: BookFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'reading', label: 'Book reading' },
  { key: 'completed', label: 'Book completed' },
  { key: 'wishlist', label: 'Wishlist' },
];

function getBookStatusColor(status: BookStatus): string {
  switch (status) {
    case 'reading':
      return colors.accent.info;
    case 'completed':
      return colors.accent.success;
    case 'wishlist':
      return colors.accent.warning;
  }
}

export default function ReadingScreen() {
  const { t } = useTranslation();
  const books = useAppStore((s) => s.books);
  const addBook = useAppStore((s) => s.addBook);
  const updateBook = useAppStore((s) => s.updateBook);
  const deleteBook = useAppStore((s) => s.deleteBook);

  const [filter, setFilter] = useState<BookFilter>('all');
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [totalPages, setTotalPages] = useState('');
  const [currentPage, setCurrentPage] = useState('0');
  const [status, setStatus] = useState<BookStatus>('wishlist');
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');

  const filtered = useMemo(() => {
    if (filter === 'all') return books;
    return books.filter((b) => b.status === filter);
  }, [books, filter]);

  const booksInProgress = books.filter((book) => book.status === 'reading').length;
  const pagesRead = books.reduce((sum, book) => sum + book.currentPage, 0);
  const pageGoal = books.reduce((sum, book) => sum + book.totalPages, 0);
  const readingProgress = pageGoal ? Math.min(100, Math.round((pagesRead / pageGoal) * 100)) : 0;

  const handleCreate = () => {
    if (!title.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    addBook({
      title: title.trim(),
      author: author.trim(),
      totalPages: parseInt(totalPages, 10) || 0,
      currentPage: parseInt(currentPage, 10) || 0,
      status,
      rating: rating || undefined,
      notes: notes.trim(),
    });
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setAuthor('');
    setTotalPages('');
    setCurrentPage('0');
    setStatus('wishlist');
    setRating(0);
    setNotes('');
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(t('Delete Book'), t('Remove this book?'), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Delete'), style: 'destructive', onPress: () => deleteBook(id) },
    ]);
  };

  const changePage = (book: Book, amount: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const nextPage = Math.max(
      0,
      Math.min(book.totalPages || Number.MAX_SAFE_INTEGER, book.currentPage + amount)
    );
    const completed = book.totalPages > 0 && nextPage >= book.totalPages;
    updateBook(book.id, {
      currentPage: nextPage,
      status: completed ? 'completed' : nextPage > 0 ? 'reading' : book.status,
      ...(completed ? { endDate: new Date().toISOString().slice(0, 10) } : {}),
    });
  };

  const renderStars = (count: number, interactive = false, onPress?: (n: number) => void) => (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable
          key={n}
          onPress={() => {
            if (interactive) {
              Haptics.selectionAsync().catch(() => {});
              onPress?.(n === count ? 0 : n);
            }
          }}
          disabled={!interactive}
          hitSlop={6}
        >
          <Feather
            name="star"
            size={interactive ? 26 : 14}
            color={n <= count ? colors.accent.warning : colors.surface.borderStrong}
          />
        </Pressable>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.topActionRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>{t('Books and progress').toUpperCase()}</Text>
                <Text style={styles.subtitle}>
                  {booksInProgress} {t('Book reading').toLowerCase()}
                </Text>
              </View>
              <Button
                title={t('Add Book')}
                onPress={() => setShowModal(true)}
                size="sm"
                icon={<Feather name="plus" size={15} color="#fff" />}
              />
            </View>

            {books.length > 0 ? (
              <Card variant="default" contentStyle={styles.summaryContent}>
                <View style={styles.summaryTop}>
                  <View>
                    <Text style={styles.summaryLabel}>{t('Overall Progress')}</Text>
                    <AnimatedNumber
                      value={readingProgress}
                      formatter={(n) => `${Math.round(n)}%`}
                      style={styles.summaryTitle}
                    />
                  </View>
                  <View style={styles.summaryIcon}>
                    <Feather name="book-open" size={19} color={colors.accent.info} />
                  </View>
                </View>
                <ProgressBar
                  progress={readingProgress}
                  color={colors.accent.info}
                  height={7}
                  style={styles.summaryProgress}
                />
                <View style={styles.summaryBottom}>
                  <Text style={styles.summaryCaption}>
                    {pagesRead.toLocaleString()} / {pageGoal.toLocaleString()} {t('pages')}
                  </Text>
                  <Text style={styles.summaryCaption}>
                    {books.filter((book) => book.status === 'completed').length}{' '}
                    {t('Book completed').toLowerCase()}
                  </Text>
                </View>
              </Card>
            ) : null}

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterBar}
            >
              {FILTERS.map((f) => (
                <Chip
                  key={f.key}
                  label={t(f.label)}
                  selected={filter === f.key}
                  onPress={() => setFilter(f.key)}
                />
              ))}
            </ScrollView>
          </View>
        }
        renderItem={({ item, index }) => {
          const progress = item.totalPages > 0 ? (item.currentPage / item.totalPages) * 100 : 0;
          const statusColor = getBookStatusColor(item.status);
          return (
            <Animated.View entering={FadeInDown.duration(200).delay(Math.min(index, 6) * 26)}>
              <Card style={styles.bookCard} contentStyle={styles.bookCardContent}>
                <View style={styles.bookHeader}>
                  <View style={[styles.statusBadge, { backgroundColor: `${statusColor}1C` }]}>
                    <Text style={[styles.statusText, { color: statusColor }]}>
                      {t(
                        item.status === 'reading'
                          ? 'Book reading'
                          : item.status === 'completed'
                          ? 'Book completed'
                          : 'Wishlist'
                      )}
                    </Text>
                  </View>
                  <Pressable onPress={() => handleDelete(item.id)} hitSlop={10}>
                    <Feather name="trash-2" size={15} color={colors.text.muted} />
                  </Pressable>
                </View>

                <Text style={styles.bookTitle}>{item.title}</Text>
                {item.author ? (
                  <Text style={styles.bookAuthor}>
                    {t('by')} {item.author}
                  </Text>
                ) : null}

                {item.status !== 'wishlist' && item.totalPages > 0 ? (
                  <View style={styles.progressSection}>
                    <ProgressBar progress={progress} color={statusColor} height={7} />
                    <View style={styles.pageControls}>
                      <Pressable
                        accessibilityLabel="Previous page"
                        onPress={() => changePage(item, -1)}
                        style={styles.pageButton}
                      >
                        <Feather name="minus" size={15} color={colors.text.primary} />
                      </Pressable>
                      <Text style={styles.progressText}>
                        {item.currentPage} / {item.totalPages} {t('pages')}
                      </Text>
                      <View style={styles.pagePlusGroup}>
                        <Pressable
                          accessibilityLabel="Next page"
                          onPress={() => changePage(item, 1)}
                          style={styles.pageButton}
                        >
                          <Feather name="plus" size={15} color={colors.text.primary} />
                        </Pressable>
                        <Pressable
                          onPress={() => changePage(item, 10)}
                          style={styles.pageStepBtn}
                        >
                          <Text style={styles.pageStepText}>+10</Text>
                        </Pressable>
                      </View>
                    </View>
                  </View>
                ) : null}

                {item.status === 'wishlist' ? (
                  <Button
                    title={t('Start reading')}
                    onPress={() =>
                      updateBook(item.id, {
                        status: 'reading',
                        startDate: new Date().toISOString().slice(0, 10),
                      })
                    }
                    variant="soft"
                    size="sm"
                    style={styles.startButton}
                  />
                ) : null}

                {item.rating ? renderStars(item.rating) : null}
              </Card>
            </Animated.View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon="book-open"
            title={t('No books')}
            description={t('Build your reading list')}
            actionLabel={t('Add Book')}
            onAction={() => setShowModal(true)}
          />
        }
      />

      <AppModal
        visible={showModal}
        onClose={resetForm}
        variant="bottomSheet"
        title={t('Add Book')}
      >
        <Input
          label={t('Title')}
          value={title}
          onChangeText={setTitle}
          placeholder={t('Book title')}
          autoFocus
        />
        <Input
          label={t('Author')}
          value={author}
          onChangeText={setAuthor}
          placeholder={t('Author name')}
        />
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Input
              label={t('Total Pages')}
              value={totalPages}
              onChangeText={setTotalPages}
              placeholder="300"
              keyboardType="numeric"
            />
          </View>
          <View style={{ width: spacing.sm + 4 }} />
          <View style={{ flex: 1 }}>
            <Input
              label={t('Current Page')}
              value={currentPage}
              onChangeText={setCurrentPage}
              placeholder="0"
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text style={styles.fieldLabel}>{t('Status')}</Text>
        <View style={styles.statusRow}>
          {(['wishlist', 'reading', 'completed'] as const).map((s) => (
            <Pressable
              key={s}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setStatus(s);
              }}
              style={[styles.statusBtn, status === s && styles.statusBtnActive]}
            >
              <Text style={[styles.statusBtnText, status === s && styles.statusBtnTextActive]}>
                {t(s === 'reading' ? 'Book reading' : s === 'completed' ? 'Book completed' : 'Wishlist')}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.fieldLabel}>{t('Rating')}</Text>
        {renderStars(rating, true, setRating)}

        <Input
          label={t('Notes')}
          value={notes}
          onChangeText={setNotes}
          placeholder={t('Your thoughts...')}
          multiline
          containerStyle={{ marginTop: spacing.md }}
        />

        <Button
          title={t('Add Book')}
          onPress={handleCreate}
          variant="primary"
          size="lg"
          disabled={!title.trim()}
          style={{ marginTop: spacing.sm }}
        />
      </AppModal>
    </View>
  );
}
