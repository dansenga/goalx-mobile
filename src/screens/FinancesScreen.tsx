import React, { useState, useMemo } from 'react';
import { FlatList, Text, Pressable, Alert, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, shadows } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import AppModal from '../components/ui/Modal';
import { format } from 'date-fns';
import { enUS, fr } from 'date-fns/locale';
import { styles } from '../components/finances/financesStyles';
import { useTranslation } from '../i18n';

type TxFilter = 'all' | 'income' | 'expense';

const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Housing',
  'Entertainment',
  'Shopping',
  'Health',
  'Education',
  'Other',
];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investments', 'Gift', 'Other'];

const CATEGORY_ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  Food: 'coffee',
  Transport: 'truck',
  Housing: 'home',
  Entertainment: 'film',
  Shopping: 'shopping-bag',
  Health: 'heart',
  Education: 'book',
  Salary: 'briefcase',
  Freelance: 'code',
  Investments: 'trending-up',
  Gift: 'gift',
  Other: 'more-horizontal',
};

export default function FinancesScreen() {
  const { t, language } = useTranslation();
  const transactions = useAppStore((s) => s.transactions);
  const addTransaction = useAppStore((s) => s.addTransaction);
  const deleteTransaction = useAppStore((s) => s.deleteTransaction);

  const [filter, setFilter] = useState<TxFilter>('all');
  const [showModal, setShowModal] = useState(false);
  const [txType, setTxType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Other');
  const [description, setDescription] = useState('');

  const income = useMemo(
    () => transactions.filter((item) => item.type === 'income').reduce((s, item) => s + item.amount, 0),
    [transactions]
  );
  const expenses = useMemo(
    () => transactions.filter((item) => item.type === 'expense').reduce((s, item) => s + item.amount, 0),
    [transactions]
  );
  const balance = income - expenses;
  const monthKey = format(new Date(), 'yyyy-MM');
  const monthTransactions = transactions.filter((transaction) =>
    transaction.date.startsWith(monthKey)
  );
  const monthIncome = monthTransactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const monthExpenses = monthTransactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const monthTotal = monthIncome + monthExpenses;
  const monthIncomeShare = monthTotal ? (monthIncome / monthTotal) * 100 : 0;

  const filtered = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
    if (filter === 'all') return sorted;
    return sorted.filter((item) => item.type === filter);
  }, [transactions, filter]);

  const handleCreate = () => {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0 || !description.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    addTransaction({
      type: txType,
      amount: amt,
      category,
      description: description.trim(),
      date: format(new Date(), 'yyyy-MM-dd'),
    });
    resetForm();
  };

  const resetForm = () => {
    setAmount('');
    setCategory('Other');
    setDescription('');
    setTxType('expense');
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(t('Delete Transaction'), t('Remove this transaction?'), [
      { text: t('Cancel'), style: 'cancel' },
      {
        text: t('Delete'),
        style: 'destructive',
        onPress: () => deleteTransaction(id),
      },
    ]);
  };

  const categories = txType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <LinearGradient
              colors={colors.gradient.finance as [string, string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.balanceHero}
            >
              <View style={styles.heroTop}>
                <View>
                  <Text style={styles.balanceEyebrow}>{t('TOTAL NET BALANCE')}</Text>
                  <Text style={styles.balanceCaption}>{t('All recorded transactions')}</Text>
                </View>
                <View style={styles.heroIcon}>
                  <Feather name="activity" size={18} color="#A7F3D0" />
                </View>
              </View>

              <AnimatedNumber
                value={balance}
                formatter={(n) =>
                  `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`
                }
                style={styles.balanceValue}
              />

              <View style={styles.monthDivider} />

              <View style={styles.monthHeading}>
                <Text style={styles.monthTitle}>
                  {format(new Date(), 'MMMM', { locale: language === 'fr' ? fr : enUS })}{' '}
                  {t('cash flow')}
                </Text>
                <Text
                  style={[
                    styles.monthNet,
                    { color: monthIncome >= monthExpenses ? '#6EE7B7' : '#FCA5A5' },
                  ]}
                >
                  {monthIncome - monthExpenses >= 0 ? '+' : '−'}$
                  {Math.abs(monthIncome - monthExpenses).toFixed(2)}
                </Text>
              </View>

              <View style={styles.flowTrack}>
                <View style={[styles.flowIncome, { width: `${monthIncomeShare}%` }]} />
                <View
                  style={[
                    styles.flowExpense,
                    { width: `${monthTotal ? 100 - monthIncomeShare : 0}%` },
                  ]}
                />
              </View>

              <View style={styles.flowLegend}>
                <View style={styles.flowLegendItem}>
                  <View style={styles.incomeDot} />
                  <Text style={styles.flowLabel}>
                    {t('Income')} ${monthIncome.toFixed(2)}
                  </Text>
                </View>
                <View style={styles.flowLegendItem}>
                  <View style={styles.expenseDot} />
                  <Text style={styles.flowLabel}>
                    {t('Spent')} ${monthExpenses.toFixed(2)}
                  </Text>
                </View>
              </View>
            </LinearGradient>

            <View style={styles.summaryRow}>
              <Card style={styles.summaryCard} contentStyle={styles.summaryCardContent}>
                <View style={[styles.summaryIcon, { backgroundColor: colors.accent.successSoft }]}>
                  <Feather name="arrow-down-left" size={17} color={colors.accent.success} />
                </View>
                <Text style={styles.summaryLabel}>{t('Income')}</Text>
                <AnimatedNumber
                  value={income}
                  formatter={(n) => `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
                  style={[styles.summaryValue, { color: colors.accent.success }]}
                />
                <Text style={styles.summaryCaption}>{t('all time')}</Text>
              </Card>

              <Card style={styles.summaryCard} contentStyle={styles.summaryCardContent}>
                <View style={[styles.summaryIcon, { backgroundColor: colors.accent.dangerSoft }]}>
                  <Feather name="arrow-up-right" size={17} color={colors.accent.danger} />
                </View>
                <Text style={styles.summaryLabel}>{t('Expenses')}</Text>
                <AnimatedNumber
                  value={expenses}
                  formatter={(n) => `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
                  style={[styles.summaryValue, { color: colors.accent.danger }]}
                />
                <Text style={styles.summaryCaption}>{t('all time')}</Text>
              </Card>
            </View>

            <View style={styles.transactionsHeading}>
              <View>
                <Text style={styles.sectionTitle}>{t('Transactions')}</Text>
                <Text style={styles.sectionSubtitle}>
                  {transactions.length} {t('entries · newest first')}
                </Text>
              </View>
              <Button
                title={t('Add')}
                onPress={() => setShowModal(true)}
                size="sm"
                icon={<Feather name="plus" size={15} color="#fff" />}
              />
            </View>

            <SegmentedControl<TxFilter>
              options={[
                { key: 'all', label: t('All'), count: transactions.length },
                {
                  key: 'income',
                  label: t('Income'),
                  count: transactions.filter((i) => i.type === 'income').length,
                },
                {
                  key: 'expense',
                  label: t('Expense'),
                  count: transactions.filter((i) => i.type === 'expense').length,
                },
              ]}
              value={filter}
              onChange={setFilter}
            />
          </View>
        }
        renderItem={({ item, index }) => {
          const icon = CATEGORY_ICONS[item.category] || 'more-horizontal';
          const isIncome = item.type === 'income';

          return (
            <Animated.View entering={FadeInDown.duration(200).delay(Math.min(index, 6) * 24)}>
              <Card style={styles.txCard} contentStyle={styles.txCardContent}>
                <View
                  style={[
                    styles.txIcon,
                    {
                      backgroundColor: isIncome
                        ? colors.accent.successSoft
                        : colors.accent.dangerSoft,
                    },
                  ]}
                >
                  <Feather
                    name={icon}
                    size={17}
                    color={isIncome ? colors.accent.success : colors.accent.danger}
                  />
                </View>
                <View style={styles.txInfo}>
                  <Text style={styles.txDesc} numberOfLines={1}>
                    {item.description}
                  </Text>
                  <Text style={styles.txCat}>
                    {t(item.category)} · {item.date}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.txAmount,
                    { color: isIncome ? colors.accent.success : colors.text.primary },
                  ]}
                >
                  {isIncome ? '+' : '−'}${item.amount.toFixed(2)}
                </Text>
                <Pressable
                  onPress={() => handleDelete(item.id)}
                  hitSlop={10}
                  style={styles.deleteButton}
                >
                  <Feather name="trash-2" size={15} color={colors.text.muted} />
                </Pressable>
              </Card>
            </Animated.View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon="dollar-sign"
            title={t('No transactions')}
            description={t('Start tracking your finances')}
            actionLabel={t('Add Transaction')}
            onAction={() => setShowModal(true)}
          />
        }
      />

      <AppModal
        visible={showModal}
        onClose={resetForm}
        variant="bottomSheet"
        title={t('Add Transaction')}
      >
        <View style={styles.typeToggle}>
          <Pressable
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              setTxType('income');
              setCategory('Other');
            }}
            style={[styles.typeBtn, txType === 'income' && styles.typeBtnIncomeActive]}
          >
            <Feather
              name="arrow-down-left"
              size={16}
              color={txType === 'income' ? colors.accent.success : colors.text.muted}
            />
            <Text
              style={[
                styles.typeBtnText,
                txType === 'income' && { color: colors.accent.success },
              ]}
            >
              {t('Income')}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              setTxType('expense');
              setCategory('Other');
            }}
            style={[styles.typeBtn, txType === 'expense' && styles.typeBtnExpenseActive]}
          >
            <Feather
              name="arrow-up-right"
              size={16}
              color={txType === 'expense' ? colors.accent.danger : colors.text.muted}
            />
            <Text
              style={[
                styles.typeBtnText,
                txType === 'expense' && { color: colors.accent.danger },
              ]}
            >
              {t('Expense')}
            </Text>
          </Pressable>
        </View>

        <Input
          label={t('Amount')}
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="numeric"
          autoFocus
        />
        <Input
          label={t('Description')}
          value={description}
          onChangeText={setDescription}
          placeholder={t('What was this for?')}
        />

        <Text style={styles.fieldLabel}>{t('Category')}</Text>
        <View style={styles.catGrid}>
          {categories.map((c) => (
            <Pressable
              key={c}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setCategory(c);
              }}
              style={[styles.catChip, category === c && styles.catChipActive]}
            >
              <Feather
                name={CATEGORY_ICONS[c] || 'tag'}
                size={14}
                color={category === c ? colors.accent.primary : colors.text.muted}
              />
              <Text style={[styles.catText, category === c && styles.catTextActive]}>
                {t(c)}
              </Text>
            </Pressable>
          ))}
        </View>

        <Button
          title={t('Add Transaction')}
          onPress={handleCreate}
          variant="primary"
          size="lg"
          disabled={!parseFloat(amount) || !description.trim()}
          style={{ marginTop: spacing.lg }}
        />
      </AppModal>
    </View>
  );
}
