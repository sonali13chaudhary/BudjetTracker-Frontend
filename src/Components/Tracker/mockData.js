
export const mockData = {
    budgets: {
      '2025-05': 3000,
      '2025-04': 3000,
      '2025-03': 2800
    },
    
    transactions: [
        { id: 1, type: 'income', amount: 4200, category_id: 1, date: '2025-05-01',time: '10:00 AM', description: 'Monthly Salary' },
        { id: 2, type: 'expense', amount: 120, category_id: 2, date: '2025-05-02',time: '10:00 AM', description: 'Groceries' },
        { id: 3, type: 'expense', amount: 45, category_id: 3, date: '2025-05-03',time: '10:00 AM', description: 'Internet Bill' },
        { id: 4, type: 'expense', amount: 35, category_id: 4, date: '2025-05-03',time: '10:00 AM', description: 'Streaming Services' },
        { id: 5, type: 'expense', amount: 200, category_id: 5, date: '2025-05-04',time: '10:00 AM', description: 'Shopping' },
        { id: 6, type: 'expense', amount: 50, category_id: 6, date: '2025-05-05',time: '10:00 AM', description: 'Gas' },
        { id: 7, type: 'expense', amount: 85, category_id: 7, date: '2025-05-06',time: '10:00 AM', description: 'Dinner' },
        { id: 8, type: 'expense', amount: 60, category_id: 3, date: '2025-05-07',time: '10:00 AM', description: 'Water Bill' },
        { id: 9, type: 'expense', amount: 55, category_id: 2, date: '2025-05-08',time: '10:00 AM', description: 'Grocery Store' },
        { id: 10, type: 'expense', amount: 800, category_id: 9, date: '2025-05-01',time: '10:00 AM', description: 'Rent' },
        { id: 11, type: 'expense', amount: 30, category_id: 4, date: '2025-05-10',time: '10:00 AM', description: 'Movie Tickets' },
        { id: 12, type: 'expense', amount: 95, category_id: 7, date: '2025-05-12',time: '10:00 AM', description: 'Restaurant' },
        { id: 13, type: 'expense', amount: 40, category_id: 8, date: '2025-05-15',time: '10:00 AM', description: 'Pharmacy' },
        { id: 14, type: 'income', amount: 200, category_id: 1, date: '2025-05-15',time: '10:00 AM', description: 'Freelance Work' },
        { id: 15, type: 'expense', amount: 150, category_id: 5, date: '2025-05-18',time: '10:00 AM', description: 'Clothing' },
        { id: 16, type: 'expense', amount: 25, category_id: 6, date: '2025-05-20',time: '10:00 AM', description: 'Public Transport' },
        
        { id: 17, type: 'income', amount: 4200, category_id: 1, date: '2025-04-01',time: '10:00 AM', description: 'Monthly Salary' },
        { id: 18, type: 'expense', amount: 130, category_id: 2, date: '2025-04-03',time: '10:00 AM', description: 'Groceries' },
        { id: 19, type: 'expense', amount: 45, category_id: 3, date: '2025-04-05',time: '10:00 AM', description: 'Internet Bill' },
        { id: 20, type: 'expense', amount: 35, category_id: 4, date: '2025-04-05',time: '10:00 AM', description: 'Streaming Services' },
        { id: 21, type: 'expense', amount: 250, category_id: 5, date: '2025-04-07',time: '10:00 AM', description: 'Shopping' },
        { id: 22, type: 'expense', amount: 800, category_id: 9, date: '2025-04-01',time: '10:00 AM', description: 'Rent' },
        { id: 23, type: 'expense', amount: 100, category_id: 6, date: '2025-04-10',time: '10:00 AM', description: 'Gas & Transport' },
        { id: 24, type: 'expense', amount: 200, category_id: 7, date: '2025-04-15',time: '10:00 AM', description: 'Dining Out' },
        { id: 25, type: 'expense', amount: 120, category_id: 8, date: '2025-04-20',time: '10:00 AM', description: 'Healthcare' },
        { id: 26, type: 'expense', amount: 70, category_id: 3, date: '2025-04-22',time: '10:00 AM', description: 'Electricity Bill' }
      ],

    categories: [
        { id: 1, name: 'Income', type: 'income', color: '#4CAF50' },
        { id: 2, name: 'Groceries', type: 'expense', color: '#4CAF50' },
        { id: 3, name: 'Utilities', type: 'expense', color: '#2196F3' },
        { id: 4, name: 'Entertainment', type: 'expense', color: '#9C27B0' },
        { id: 5, name: 'Shopping', type: 'expense', color: '#FF9800' },
        { id: 6, name: 'Transportation', type: 'expense', color: '#795548' },
        { id: 7, name: 'Dining Out', type: 'expense', color: '#F44336' },
        { id: 8, name: 'Healthcare', type: 'expense', color: '#00BCD4' },
        { id: 9, name: 'Housing', type: 'expense', color: '#607D8B' }
      ],

       monthlyData : [
          { month: "Jan", income: 4000, expenses: 3200 },
          { month: "Feb", income: 4100, expenses: 3300 },
          { month: "Mar", income: 4200, expenses: 2800 },
          { month: "Apr", income: 4000, expenses: 3000 },
          { month: "May", income: 4350, expenses: 3100 },
        ]
}