import type { Message } from '@/types/message'

// Tin nhắn giả theo từng cuộc trò chuyện, chỉ cuộc đầu có nội dung đầy đủ
export const MOCK_MESSAGES: Record<string, Message[]> = {
  c1: [
    { id: 'm1', senderId: 'u1', type: 'text', text: 'Yeah everything is fine. Our next meeting tomorrow at 10.00 AM', time: '09:40' },
    { id: 'm2', senderId: 'me', type: 'text', text: "Wow that's great", time: '09:41', seen: true },
    {
      id: 'm3',
      senderId: 'u1',
      type: 'images',
      images: [
        { src: 'https://picsum.photos/id/1/148/99', alt: 'Ảnh 1' },
        { src: 'https://picsum.photos/id/2/148/99', alt: 'Ảnh 2' },
      ],
      time: '09:42',
    },
    { id: 'm4', senderId: 'me', type: 'file', file: { name: 'design-phase-1-approved.pdf', size: '12.5 MB' }, time: '09:43', seen: true },
  ],
  c2: [{ id: 'm5', senderId: 'u2', type: 'text', text: 'Hẹn gặp bạn vào cuối tuần nhé!', time: '08:15' }],
}
