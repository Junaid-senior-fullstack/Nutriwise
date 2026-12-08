import { ChatConversation, ConversationCategory } from '../types/chat';

export const CONVERSATION_CATEGORIES: ConversationCategory[] = [
  'All',
  'Nutrition',
  'Diet Plan',
  'Hydration',
  'Fitness',
  'Wellness',
];

export const SUGGESTED_QUESTIONS: string[] = [
  'How can I improve my nutrition?',
  'Create a healthy diet plan.',
  'Explain my BMI.',
  'How much water should I drink?',
  'What are healthy breakfast options?',
  'Help me understand my symptoms.',
];

export const WELCOME_GREETING =
  'Hello Elena. I am your NutriWise AI Health Assistant. Ask me about balanced meal planning, macronutrients, hydration habits, or everyday wellness topics.';

export const INITIAL_CONVERSATIONS: ChatConversation[] = [
  {
    id: 'conv-nutrition-1',
    title: 'Balanced Protein & Fiber Targets',
    category: 'Nutrition',
    updatedAt: 'Today, 9:40 AM',
    messages: [
      {
        id: 'm-101',
        role: 'assistant',
        content: WELCOME_GREETING,
        timestamp: '9:38 AM',
        isMock: true,
      },
      {
        id: 'm-102',
        role: 'user',
        content: 'How can I distribute 130 g of protein evenly across three meals?',
        timestamp: '9:39 AM',
      },
      {
        id: 'm-103',
        role: 'assistant',
        content:
          'Simulated demo response: Aim for roughly 35–40 g protein at breakfast, lunch, and dinner, plus a 15–20 g afternoon snack.\n\n• Breakfast: 200 g Greek yogurt + 2 tbsp hemp seeds + 1 boiled egg (~36 g)\n• Lunch: 140 g grilled chicken breast or firm tofu with quinoa (~38 g)\n• Snack: Cottage cheese or roasted edamame (~16 g)\n• Dinner: 160 g baked salmon with lentils and greens (~40 g)',
        timestamp: '9:40 AM',
        isMock: true,
      },
    ],
  },
  {
    id: 'conv-diet-2',
    title: 'Mediterranean Weekday Meal Prep',
    category: 'Diet Plan',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'm-201',
        role: 'user',
        content: 'Can you outline a simple Mediterranean lunch prep for 3 workdays?',
        timestamp: 'Yesterday, 4:12 PM',
      },
      {
        id: 'm-202',
        role: 'assistant',
        content:
          'Simulated demo response: Prepare a modular grain-and-legume base you can vary with dressings:\n\n1. Batch-cook 2 cups farro or quinoa and roast a sheet pan of zucchini, bell peppers, and chickpeas.\n2. Store grilled fish or herb chicken separately so greens stay crisp.\n3. Add extra-virgin olive oil, lemon juice, and fresh herbs right before eating.',
        timestamp: 'Yesterday, 4:13 PM',
        isMock: true,
      },
    ],
  },
  {
    id: 'conv-hydration-3',
    title: 'Afternoon Hydration & Electrolytes',
    category: 'Hydration',
    updatedAt: '2 days ago',
    messages: [
      {
        id: 'm-301',
        role: 'user',
        content: 'How much water should I drink around a 45-minute brisk walk?',
        timestamp: '2 days ago',
      },
      {
        id: 'm-302',
        role: 'assistant',
        content:
          'Simulated demo response: For a moderate 45-minute walk, drinking 250–350 ml about 30 minutes beforehand and another 300–400 ml afterward is typically sufficient unless weather is very hot or humid.',
        timestamp: '2 days ago',
        isMock: true,
      },
    ],
  },
  {
    id: 'conv-fitness-4',
    title: 'Pre-Workout Breakfast Timing',
    category: 'Fitness',
    updatedAt: '4 days ago',
    messages: [
      {
        id: 'm-401',
        role: 'user',
        content: 'What should I eat 60 minutes before morning strength training?',
        timestamp: '4 days ago',
      },
      {
        id: 'm-402',
        role: 'assistant',
        content:
          'Simulated demo response: Choose easily digestible carbohydrates paired with a modest amount of protein—for example, a small banana with 150 g low-fat yogurt or a slice of sourdough toast with a soft-boiled egg.',
        timestamp: '4 days ago',
        isMock: true,
      },
    ],
  },
];
