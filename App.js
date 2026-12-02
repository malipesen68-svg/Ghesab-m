
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from 'react-native';

export default function App() {
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState('');

  const addMoney = (type) => {
    const value = Number(amount.replace(',', '.'));
    if (!value || value <= 0) return;

    setBalance(prev =>
      type === 'income' ? prev + value : prev - value
    );
    setAmount('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>GG HESABIM</Text>
        <Text style={styles.subtitle}>Kişisel hesap defterin</Text>

        <View style={styles.card}>
          <Text style={styles.label}>TOPLAM BAKİYE</Text>
          <Text style={styles.balance}>
            {balance.toLocaleString('tr-TR')} ₺
          </Text>
        </View>

        <Text style={styles.heading}>İşlem ekle</Text>
        <TextInput
          style={styles.input}
          placeholder="Tutar gir (TL)"
          placeholderTextColor="#888"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />

        <TouchableOpacity
          style={styles.income}
          onPress={() => addMoney('income')}
        >
          <Text style={styles.buttonText}>+ Gelir ekle</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.expense}
          onPress={() => addMoney('expense')}
        >
          <Text style={styles.buttonText}>− Gider ekle</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          GG Hesabım ile hesaplarını kolayca takip et.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10131A'
  },
  content: {
    padding: 22,
    paddingTop: 45
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    color: '#999',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 35
  },
  card: {
    backgroundColor: '#202633',
    padding: 25,
    borderRadius: 18,
    marginBottom: 35
  },
  label: {
    color: '#AAB2C0',
    fontSize: 13
  },
  balance: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 12
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15
  },
  input: {
    backgroundColor: '#202633',
    color: '#FFFFFF',
    padding: 17,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 17
  },
  income: {
    backgroundColor: '#168653',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12
  },
  expense: {
    backgroundColor: '#B83D48',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  note: {
    color: '#777',
    textAlign: 'center',
    marginTop: 35
  }
});
