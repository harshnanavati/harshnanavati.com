import type { Diagram } from './types';

export const diagrams: Diagram[] = [
  {
    caption: 'Everything runs on the phone. Changes, like adding a loan, are only proposed until the user taps Confirm.',
    lanes: [
      {
        steps: [
          { label: 'Question, in English or Hinglish' },
          { label: 'Small LLM picks a function', tech: 'MiniCPM5-2B on llama.cpp' },
          { label: 'Engine calculates in exact paise', tech: 'Dart, ported from Python', key: true },
          { label: 'Model words the answer' },
          { label: 'Number check: every figure traced to the engine or the user' },
        ],
      },
    ],
  },
];
