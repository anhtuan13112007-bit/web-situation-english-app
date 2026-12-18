import { SituationItem } from '../types';

export const FRAMEWORK_REFERENCE = {
  rules: [
    {
      title: '1 vấn đề (+ nguyên nhân tâm lý)',
      description: 'Gộp toàn bộ phương án xử lý vào 1 khung trả lời duy nhất gồm Action – Saying – Goal (không tách thành 2 bước).',
      badge: '1 Khung',
    },
    {
      title: '2 vấn đề riêng biệt',
      description: 'Giải quyết cả 2 vấn đề, trong đó mỗi vấn đề trình bày thành 1 khung Action – Saying – Goal riêng (tổng cộng 2 khung).',
      badge: '2 Khung',
    },
    {
      title: 'Giọng điệu sư phạm (Tone)',
      description: 'Luôn giữ thái độ bình tĩnh (calm), tôn trọng (respectful), không phán xét (non-judgmental) và hướng tới giải pháp (solution-focused).',
      badge: 'Tone chuẩn',
    },
  ],
  table: [
    {
      part: 'Action',
      question: 'What would you do?',
      remember: 'Give clear actions.',
      guideVi: 'Nêu hành động cụ thể, rõ thời điểm (after class, at the start of the next class) và đối tượng (one-on-one with the student, the whole class).',
    },
    {
      part: 'Saying',
      question: 'What would you say?',
      remember: 'Use direct speech.',
      guideVi: 'Viết nguyên văn lời giáo viên nói trực tiếp với học sinh trong dấu ngoặc kép (dùng ngôi I / you / we, câu hỏi mở, giọng điệu tôn trọng và khích lệ).',
    },
    {
      part: 'Goal',
      question: 'Why would you do it?',
      remember: 'Explain your purpose.',
      guideVi: 'Giải thích mục đích sư phạm: hiểu nguyên nhân, xây dựng niềm tin, duy trì môi trường học tập tôn trọng và hiệu quả.',
    },
  ],
};

export const SITUATION_ITEMS: SituationItem[] = [
  {
    id: 'slide-sit-1',
    code: 'Slide 1–3',
    titleVi: 'Học sinh mất tập trung, xem điện thoại và nói chuyện riêng',
    sourceLabel: 'Slide Bài giảng',
    topic: 'Disruption',
    problemCount: 2,
    problemNoteVi: '2 vấn đề riêng biệt: (1) Học sinh mất tập trung (cần gặp 1-1 tìm nguyên nhân gốc rễ) & (2) Xem điện thoại, nói chuyện riêng ảnh hưởng lớp (nhắc nội quy cả lớp).',
    promptEn:
      'While teaching a lesson, you notice that one student frequently gets distracted. They often look at their phone or talk to friends instead of participating in the discussion. This behavior makes it difficult for them to learn and can also disturb the other students. What should you do?',
    promptVi:
      'Trong khi đang giảng bài, bạn nhận thấy một học sinh thường xuyên bị mất tập trung. Học sinh đó hay nhìn vào điện thoại hoặc nói chuyện với bạn bè thay vì tham gia thảo luận. Hành vi này khiến em ấy khó tiếp thu bài học và cũng có thể làm phiền các học sinh khác. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Vấn đề 1: Học sinh mất tập trung (Engagement with the Student)',
        action:
          'Schedule a one-on-one meeting with the student during office hours or after class. Start the conversation positively by expressing your concern for his/her learning and ask open-ended questions.',
        saying:
          '"I\'ve noticed you seem distracted during class. Is there something bothering you? How do you feel during class discussions? Do you find it challenging to participate?"',
        goal: 'Understand the underlying reasons for his/her distraction and show that you care about his/her experience in the classroom.',
        structureNoteVi: 'Hẹn gặp riêng tư 1-1 sau giờ học, mở lời tích cực và đặt câu hỏi mở để tìm nguyên nhân gốc rễ (underlying reasons).',
      },
      {
        labelVi: 'Vấn đề 2: Xem điện thoại và nói chuyện riêng ảnh hưởng lớp',
        action:
          'At the start of the next class, remind all students about the rules for phone use and participation.',
        saying:
          '"I want everyone to be involved in our discussions, so let\'s all put our phones away during class so we can focus on learning."',
        goal: 'Ensure that all students understand the importance of following classroom rules. This helps to maintain a respectful and focused environment where everyone can learn effectively.',
        structureNoteVi: 'Nhắc lại nội quy chung cho cả lớp một cách tích cực với đại từ "we / let\'s".',
      },
    ],
    suggestedVocabIds: ['distracted', 'disturb', 'participate', 'underlying', 'schedule', 'one-on-one', 'express-concern', 'open-ended', 'maintain', 'respectful'],
    suggestedPatternIds: ['act-1', 'act-2', 'act-4', 'say-1', 'say-4', 'say-6', 'goal-1', 'goal-3'],
  },
  {
    id: 'slide-sit-2',
    code: 'Slide 5 (HW)',
    titleVi: 'Học sinh gian lận trong bài kiểm tra vì sợ trượt dù đã học chăm',
    sourceLabel: 'Bài tập về nhà',
    topic: 'Cheating',
    problemCount: 1,
    problemNoteVi: '1 vấn đề kèm nguyên nhân tâm lý: Học sinh gian lận do học chăm nhưng vẫn cảm thấy chưa sẵn sàng và quá sợ trượt -> gộp vào 1 khung duy nhất.',
    promptEn:
      'During a test, you see a student looking at the paper of the person next to him/her several times. After the test, you find out that this student studied hard but still felt unprepared. Because he/she was worried about failing, he/she decided to cheat out of desperation.',
    promptVi:
      'Trong một bài kiểm tra, bạn nhìn thấy một học sinh liếc nhìn bài của người ngồi bên cạnh nhiều lần. Sau bài kiểm tra, bạn biết được rằng học sinh này đã học rất chăm chỉ nhưng vẫn cảm thấy chưa đủ tự tin/chưa chuẩn bị kỹ. Vì quá lo lắng sẽ bị trượt, em ấy đã quyết định gian lận trong lúc tuyệt vọng.',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề + nguyên nhân tâm lý)',
        action:
          'Schedule a private one-on-one meeting with the student after the test, start empathetically by acknowledging his/her hard work, clearly address the cheating behavior according to school policy, ask what made him/her feel unprepared, and build a simple review plan together for future exams.',
        saying:
          '"I know you studied very hard for this test, and I appreciate your effort. However, I noticed you looking at your classmate\'s paper, and cheating doesn\'t reflect what you truly know. What made you feel unprepared? Let\'s review the difficult topics together and make a study checklist so you feel confident next time—please always ask me for help before a test instead of cheating."',
        goal: 'Uphold academic integrity while showing empathy and care, understand the root causes of the student\'s test anxiety, and guide him/her toward honest, effective study habits for future assessments.',
      },
    ],
    suggestedVocabIds: ['cheat', 'desperation', 'unprepared', 'academic-integrity', 'schedule', 'one-on-one', 'encourage'],
    suggestedPatternIds: ['act-1', 'act-2', 'say-2', 'say-7', 'say-8', 'goal-2', 'goal-4'],
  },
  {
    id: 'ext-1',
    code: 'Ví dụ 1',
    titleVi: 'Học sinh nhút nhát, lo âu khi phát biểu trước lớp dù bài viết tốt',
    sourceLabel: 'Ví dụ mở rộng',
    topic: 'Disengagement',
    problemCount: 1,
    problemNoteVi: '1 vấn đề + nguyên nhân tâm lý: Ít nói trong thảo luận vì lo âu khi nói trước đám đông.',
    promptEn:
      'During group discussions, one quiet student rarely speaks and avoids eye contact. Although their written work is good, they seem anxious whenever asked to share ideas in front of the class. What should you do?',
    promptVi:
      'Trong các buổi thảo luận nhóm, một học sinh trầm tính hiếm khi phát biểu và thường tránh giao tiếp bằng mắt. Dù bài viết của em rất tốt, em tỏ ra lo âu mỗi khi được mời chia sẻ ý kiến trước lớp. Bạn nên làm gì?',
    frames: [
      {
        action:
          'Talk privately with the student after class to praise his/her thoughtful written work, ask gently about his/her anxiety when speaking, and introduce low-pressure pair-share activities (Think–Pair–Share) in upcoming lessons so he/she can practice sharing with one partner before speaking to the whole class.',
        saying:
          '"Your written ideas are always clear and thoughtful. I\'ve noticed you seem a bit anxious during class discussions—how would you feel about sharing your ideas with one partner first before we discuss as a whole class?"',
        goal: 'Build the student\'s self-confidence by recognizing his/her strengths, reduce speaking anxiety, and create a supportive environment where quiet learners can gradually participate comfortably.',
      },
    ],
    suggestedVocabIds: ['participate', 'one-on-one', 'encourage', 'supportive', 'respectful'],
    suggestedPatternIds: ['act-1', 'act-2', 'say-1', 'say-4', 'goal-2'],
  },
  {
    id: 'ext-2',
    code: 'Ví dụ 2',
    titleVi: 'Hai học sinh tranh cãi gay gắt, không hợp tác khi làm việc nhóm',
    sourceLabel: 'Ví dụ mở rộng',
    topic: 'Group Conflict',
    problemCount: 1,
    problemNoteVi: '1 vấn đề: Xung đột phân chia công việc giữa hai học sinh trong dự án nhóm.',
    promptEn:
      'During a group project, two students start arguing loudly about how to divide the work and refuse to cooperate with each other, slowing down the whole group. What should you do?',
    promptVi:
      'Trong một dự án nhóm, hai học sinh bắt đầu tranh cãi to tiếng về cách chia việc và từ chối hợp tác với nhau, làm chậm tiến độ của cả nhóm. Bạn nên làm gì?',
    frames: [
      {
        action:
          'Approach the group calmly, invite the two students to step aside for a brief private mediation so each can explain his/her view without interruption, and help them agree on clear, fair written roles for the project.',
        saying:
          '"Let\'s pause for a moment and talk calmly over here. I\'d like to hear both of your perspectives—what part of the workload feels unfair, and how can we divide the tasks clearly so your team can move forward?"',
        goal: 'De-escalate the conflict quickly without disrupting other groups, ensure both students feel heard, and strengthen their collaboration and respectful communication skills.',
      },
    ],
    suggestedVocabIds: ['conflict', 'collaborate', 'disruptive', 'respectful', 'clarify'],
    suggestedPatternIds: ['act-6', 'say-6', 'goal-3', 'goal-4'],
  },
  {
    id: 'ext-3',
    code: 'Ví dụ 3',
    titleVi: 'Học sinh học yếu gục đầu chán nản, muốn bỏ cuộc vì bài khó',
    sourceLabel: 'Ví dụ mở rộng',
    topic: 'Disengagement',
    problemCount: 1,
    problemNoteVi: '1 vấn đề + nguyên nhân tâm lý: Muốn bỏ cuộc vì cảm thấy bài tập vượt quá sức.',
    promptEn:
      'While working on a challenging exercise, a struggling student puts their head down, stops trying, and says they will never understand the subject. What should you do?',
    promptVi:
      'Khi đang làm một bài tập khó, một học sinh học yếu gục đầu xuống bàn, ngừng cố gắng và nói rằng em ấy sẽ không bao giờ hiểu được môn học này. Bạn nên làm gì?',
    frames: [
      {
        action:
          'Walk over quietly during independent work (or check in right after class), validate the student\'s frustration without criticizing, break the assignment into one small manageable first step, and offer a brief guided review or supportive study partner.',
        saying:
          '"I can see this exercise feels frustrating right now, and it\'s completely normal to struggle with new material. Let\'s look at just the first question together—which part feels most confusing? Step by step, you can get this."',
        goal: 'Ease the student\'s frustration and helplessness, show genuine care, and help him/her achieve a small win to rebuild motivation and a growth mindset.',
      },
    ],
    suggestedVocabIds: ['disengaged', 'supportive', 'encourage', 'clarify', 'underlying'],
    suggestedPatternIds: ['act-5', 'say-2', 'say-5', 'say-7', 'goal-2', 'goal-4'],
  },
  {
    id: 'prac-1',
    code: 'Practice 1',
    titleVi: 'Một vài học sinh liên tục nói chuyện, ngắt lời dù đã được nhắc nhở',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Disruption',
    problemCount: 1,
    problemNoteVi: '1 vấn đề: Nhóm học sinh liên tục nói chuyện, gây gián đoạn bài giảng dù đã nhắc.',
    promptEn:
      'You notice that a few students are consistently interrupting the class and talking while you are teaching. This behavior disrupts the lesson and makes it hard for other students to concentrate. Despite reminding them to stay quiet, they continue to disrupt the class. What should you do to address the situation?',
    promptVi:
      'Bạn nhận thấy một vài học sinh liên tục ngắt lời và nói chuyện trong lúc bạn đang giảng bài. Hành vi này làm gián đoạn tiết học và khiến các bạn khác khó tập trung. Dù bạn đã nhắc giữ trật tự, các em vẫn tiếp tục gây rối. Bạn nên làm gì để giải quyết tình huống này?',
    frames: [
      {
        action:
          'Pause briefly to regain attention, avoid arguing in front of the class, and hold a calm private meeting with those students right after class to address their repeated interruptions, understand why they keep talking, and agree on clear seating or behavior expectations for the next lesson.',
        saying:
          '"I\'ve noticed you\'ve been talking during the lesson even after my reminders, which makes it hard for your classmates to concentrate. Is there something making it difficult to focus? Let\'s agree on a plan—such as sitting in different seats—so everyone can learn respectfully."',
        goal: 'Stop the ongoing disruption without escalating tension in class, identify any underlying reasons for the behavior, and reinforce respectful classroom norms so all students can concentrate effectively.',
      },
    ],
    suggestedVocabIds: ['disruptive', 'disturb', 'underlying', 'reinforce', 'respectful', 'maintain'],
    suggestedPatternIds: ['act-1', 'act-3', 'say-1', 'say-3', 'goal-3'],
  },
  {
    id: 'prac-2',
    code: 'Practice 2',
    titleVi: 'Không hiểu hướng dẫn/bài học & Lặp lại việc không làm bài tập về nhà',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Homework',
    problemCount: 2,
    problemNoteVi: '2 vấn đề riêng biệt: (1) Nhiều học sinh không hiểu hướng dẫn/kiến thức bài học & (2) Tình trạng thiếu bài tập về nhà lặp lại lần thứ hai trong học kỳ.',
    promptEn:
      'You have assigned a homework task, but a significant number of students did not complete it. When asked, many of them claim they did not understand the instructions or the material. This is the second time this has happened this semester. What should you do to address the situation?',
    promptVi:
      'Bạn đã giao một nhiệm vụ bài tập về nhà nhưng một số lượng đáng kể học sinh không hoàn thành. Khi được hỏi, nhiều em cho rằng mình không hiểu hướng dẫn hoặc kiến thức bài học. Đây là lần thứ hai điều này xảy ra trong học kỳ này. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Vấn đề 1: Nhiều học sinh không hiểu hướng dẫn hoặc kiến thức bài học',
        action:
          'Pause new content briefly in class to review the confusing concepts step by step, break the instructions down with a clear worked example on the board, and ask quick check-for-understanding questions before moving on.',
        saying:
          '"I hear that many of you found the instructions and material unclear, so let\'s go through one example together step by step. Which specific part felt most confusing to you?"',
        goal: 'Clarify misunderstandings immediately, ensure students grasp the core material and task expectations, and build a supportive environment where they feel comfortable asking for clarification.',
      },
      {
        labelVi: 'Vấn đề 2: Tình trạng không hoàn thành BTVN lặp lại lần thứ hai trong học kỳ',
        action:
          'Set a fair, short extension for this assignment while establishing a consistent homework routine—such as posting written instructions with examples and reserving the last five minutes of every lesson for students to start the task and ask questions before going home.',
        saying:
          '"Since this is the second time many homework tasks weren\'t completed, let\'s adjust our routine. From now on, we\'ll review the instructions together and start the first question in class—please message or ask me early if you get stuck instead of leaving the work undone."',
        goal: 'Prevent recurring incomplete homework, encourage student responsibility and early help-seeking, and create a reliable support system so everyone can finish assignments on time.',
      },
    ],
    suggestedVocabIds: ['unprepared', 'clarify', 'supportive', 'encourage', 'reinforce'],
    suggestedPatternIds: ['act-5', 'say-5', 'say-7', 'goal-4', 'goal-5'],
  },
  {
    id: 'prac-3',
    code: 'Practice 3',
    titleVi: 'Học sinh thường xuyên đi học muộn dù đã trao đổi, gây gián đoạn lớp',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Tardiness',
    problemCount: 1,
    problemNoteVi: '1 vấn đề: Học sinh lặp lại việc đi muộn và gây xáo trộn cho các bạn cùng lớp.',
    promptEn:
      'You have a student who often arrives late to class. Despite your discussions with them about the importance of being on time, they continue to disrupt the class by entering late, causing distractions for their peers. What should you do to address the situation?',
    promptVi:
      'Bạn có một học sinh thường xuyên đi học muộn. Mặc dù bạn đã trao đổi với em ấy về tầm quan trọng của việc đúng giờ, em vẫn tiếp tục làm gián đoạn lớp học khi vào muộn, gây xao nhãng cho các bạn khác. Bạn nên làm gì?',
    frames: [
      {
        action:
          'Schedule a focused one-on-one meeting with the student after class to uncover the real obstacles causing their repeated lateness, set a quiet late-entry routine (entering through the back seat without interrupting), and agree on a realistic punctuality goal together.',
        saying:
          '"We\'ve talked about arriving on time before, so I want to check in—what is making it hard for you to get to class on schedule? While we work on fixing that, if you are ever late, please enter quietly and catch up after class so we don\'t distract your peers."',
        goal: 'Address the root cause of chronic tardiness constructively, minimize classroom disruptions for other students, and help the student build accountability and punctuality habits.',
      },
    ],
    suggestedVocabIds: ['punctual', 'disturb', 'disruptive', 'underlying', 'schedule', 'one-on-one'],
    suggestedPatternIds: ['act-1', 'act-3', 'say-3', 'goal-1', 'goal-4'],
  },
  {
    id: 'prac-4',
    code: 'Practice 4',
    titleVi: 'Học sinh buồn bã về điểm số vì không hiểu rõ tiêu chí chấm điểm',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Grade Dispute',
    problemCount: 1,
    problemNoteVi: '1 vấn đề + nguyên nhân tâm lý: Bất mãn về điểm số do không hiểu kỳ vọng/tiêu chí bài tập.',
    promptEn:
      'After giving feedback on an assignment, a student approaches you, upset because they feel their grade does not reflect their effort. They express that they worked hard but didn\'t understand the expectations. What should you do to address the situation?',
    promptVi:
      'Sau khi bạn trả nhận xét cho một bài tập, một học sinh đến gặp bạn trong tâm trạng buồn bã vì cảm thấy điểm số không phản ánh đúng nỗ lực của mình. Em chia sẻ rằng mình đã làm việc rất chăm chỉ nhưng không hiểu rõ các yêu cầu/kỳ vọng của bài. Bạn nên làm gì?',
    frames: [
      {
        action:
          'Meet privately with the student after class, listen calmly to validate their effort and frustration, walk through their assignment alongside the grading rubric to show exactly where points were lost, and explain how they can apply this feedback to improve next time.',
        saying:
          '"I can see how hard you worked, and I understand why you feel disappointed with this grade. Let\'s look at the rubric together so I can show you what was expected and how we can use this feedback to help you score higher on the next assignment."',
        goal: 'Acknowledge the student\'s effort to ease frustration, make grading expectations transparent, and turn a disappointing grade into a clear, motivating learning opportunity.',
      },
    ],
    suggestedVocabIds: ['rubric', 'clarify', 'supportive', 'encourage', 'one-on-one'],
    suggestedPatternIds: ['act-2', 'act-8', 'say-2', 'say-7', 'goal-5'],
  },
  {
    id: 'prac-5',
    code: 'Practice 5',
    titleVi: 'Học sinh chán nản với phương pháp dạy mới & Không xong hoạt động trên lớp',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Disengagement',
    problemCount: 2,
    problemNoteVi: '2 vấn đề riêng biệt: (1) Học sinh nhàm chán, thiếu gắn kết với phương pháp mới & (2) Thường xuyên không hoàn thành hoạt động trên lớp.',
    promptEn:
      'You have been implementing a new teaching strategy, but you notice that many students seem disengaged and are not participating as actively as before. They appear bored during lessons and often do not complete in-class activities. What should you do to address the situation?',
    promptVi:
      'Bạn đang áp dụng một phương pháp giảng dạy mới, nhưng nhận thấy nhiều học sinh có vẻ thiếu gắn kết và không tham gia tích cực như trước. Các em trông có vẻ chán nản trong giờ học và thường không hoàn thành các hoạt động trên lớp. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Vấn đề 1: Học sinh cảm thấy nhàm chán, thiếu gắn kết với phương pháp mới',
        action:
          'Collect quick anonymous feedback (such as a two-minute exit ticket) at the end of class to learn what students find boring or difficult about the new strategy, then adjust the lessons by blending interactive elements, relatable examples, and student choice.',
        saying:
          '"I\'ve noticed the new teaching method hasn\'t felt as engaging lately, and your learning experience matters to me. Please write down one thing that isn\'t working and one activity you enjoy so I can adjust our lessons to be more interactive."',
        goal: 'Understand students\' reactions to the new teaching approach, show that their feedback is valued, and adapt instruction to restore curiosity and active participation.',
      },
      {
        labelVi: 'Vấn đề 2: Học sinh thường xuyên không hoàn thành các hoạt động trên lớp',
        action:
          'Break in-class activities into shorter, timed chunks with clear milestones, pair students for quick peer check-ins, and circulate around the room to offer immediate guidance and keep everyone on track.',
        saying:
          '"Let\'s break today\'s activity into two short ten-minute parts and work with a partner—raise your hand anytime you get stuck so we can finish each step together before the bell."',
        goal: 'Make in-class tasks feel manageable rather than overwhelming, maintain steady momentum, and increase completion rates across the class.',
      },
    ],
    suggestedVocabIds: ['disengaged', 'participate', 'supportive', 'collaborate', 'encourage'],
    suggestedPatternIds: ['act-5', 'act-7', 'say-1', 'say-7', 'goal-5'],
  },
  {
    id: 'prac-6',
    code: 'Practice 6',
    titleVi: 'Học sinh nộp bài luận có dấu hiệu dùng AI với từ vựng vượt xa trình độ lớp',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Cheating',
    problemCount: 1,
    problemNoteVi: '1 vấn đề + nguyên nhân tiềm ẩn: Học sinh nộp bài luận nghi dùng AI tạo sinh -> gộp vào 1 khung duy nhất (gặp riêng 1-1 kiểm chứng nhẹ nhàng, làm rõ trung thực học thuật và hướng dẫn cách viết lại).',
    promptEn:
      'When grading homework essays, you notice that a student has submitted a piece of writing that appears to be generated by AI, using advanced vocabulary and complex structures far above their usual class level. What should you do to address the situation?',
    promptVi:
      'Khi chấm bài luận về nhà, bạn nhận thấy một học sinh nộp bài viết có dấu hiệu được tạo bởi AI, sử dụng từ vựng nâng cao và cấu trúc phức tạp vượt xa trình độ thường ngày của em ấy trên lớp. Bạn nên làm gì để giải quyết tình huống này?',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề + nguyên nhân tiềm ẩn)',
        action:
          'Schedule a private one-on-one meeting with the student after class or during office hours, start calmly without accusing them immediately, ask them to explain the main ideas and vocabulary of their essay in their own words, clarify the rules on academic integrity and appropriate AI use, and arrange for them to rewrite or revise the draft independently with clear scaffolding.',
        saying:
          '"Thank you for submitting your essay on time. I noticed the style and vocabulary here are quite different from your usual writing in class, so could you walk me through your main ideas in your own words? I want to make sure your work reflects your real voice and follows our academic integrity guidelines—if the task felt overwhelming, let\'s outline a simpler draft together so you can rewrite it confidently."',
        goal: 'Uphold academic integrity fairly without publicly embarrassing the student, uncover any underlying difficulties such as lack of confidence or time pressure, and guide the learner toward honest, independent writing skills.',
        structureNoteVi: 'Không kết tội công khai; hẹn gặp 1-1, mời học sinh diễn giải lại ý bằng lời của mình, nhắc chuẩn mực trung thực học thuật và hỗ trợ lập dàn ý viết lại.',
      },
    ],
    suggestedVocabIds: ['academic-integrity', 'cheat', 'unprepared', 'underlying', 'schedule', 'one-on-one', 'clarify', 'encourage'],
    suggestedPatternIds: ['act-1', 'act-3', 'say-3', 'say-7', 'say-8', 'goal-1', 'goal-4'],
  },
  {
    id: 'prac-7',
    code: 'Practice 7',
    titleVi: 'Học sinh vốn chăm chỉ nhưng liên tục ngủ gật buổi sáng do đi làm thêm khuya',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Disengagement',
    problemCount: 1,
    problemNoteVi: '1 vấn đề + nguyên nhân hoàn cảnh: Học sinh ngủ gật trong giờ sáng do làm thêm khuya -> gộp 1 khung (thăm hỏi riêng đầy thấu cảm và điều chỉnh cách hỗ trợ học tập).',
    promptEn:
      'A student who is normally attentive and hardworking keeps falling asleep during your morning classes. When you check in briefly, you learn that they have been working a late-night part-time job to help their family. What should you do?',
    promptVi:
      'Một học sinh vốn thường ngày rất chú ý và chăm chỉ dạo này liên tục ngủ gật trong các tiết học buổi sáng. Khi hỏi thăm nhanh, bạn biết được em đang phải đi làm thêm ca khuya để phụ giúp gia đình. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề + nguyên nhân hoàn cảnh)',
        action:
          'Speak privately with the student after class to express empathy and appreciation for their responsibility, check how their sleep and workload are affecting their health, share concise lesson summaries or audio notes for catch-up, seat them near the front with brief active check-ins during morning lessons, and connect them with a school counselor if schedule adjustments are needed.',
        saying:
          '"I know how dedicated you normally are in class, and I really admire how hard you\'re working to support your family. At the same time, I\'m concerned about your rest and your morning learning—how can we adjust your study routine or share quick summary notes so you can stay awake and keep up without burning out?"',
        goal: 'Show genuine care and respect for the student\'s personal situation, maintain their dignity and motivation, and provide practical academic support so they can balance responsibilities with effective learning.',
        structureNoteVi: 'Thấu cảm và trân trọng tinh thần trách nhiệm của học sinh trước, sau đó mới bàn giải pháp hỗ trợ ghi chú bài và kết nối cố vấn học đường nếu cần.',
      },
    ],
    suggestedVocabIds: ['distracted', 'express-concern', 'one-on-one', 'supportive', 'encourage', 'underlying'],
    suggestedPatternIds: ['act-1', 'act-2', 'say-1', 'say-2', 'say-7', 'goal-1', 'goal-2'],
  },
  {
    id: 'prac-8',
    code: 'Practice 8',
    titleVi: 'Một học sinh tự tin lấn át toàn bộ thảo luận nhóm khiến bạn khác im lặng',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Group Conflict',
    problemCount: 1,
    problemNoteVi: '1 vấn đề: Mất cân bằng tương tác nhóm do một học sinh nói quá nhiều và át lời các bạn trầm tính -> giải quyết bằng phân vai rõ ràng và trao đổi riêng khéo léo.',
    promptEn:
      'During a small-group discussion, one confident student dominates the conversation, interrupts teammates, and finishes the task alone, leaving quieter group members silent and sidelined. What should you do?',
    promptVi:
      'Trong một buổi thảo luận nhóm nhỏ, một học sinh tự tin lấn át toàn bộ cuộc trò chuyện, ngắt lời các bạn cùng nhóm và tự làm hết phần việc, khiến những thành viên trầm tính hơn bị im lặng và đứng ngoài cuộc. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề: Cân bằng vai trò nhóm)',
        action:
          'Intervene gently at the group table by introducing structured turn-taking and rotating group roles (such as facilitator, timekeeper, note-taker, and presenter), invite quieter members directly to share their thoughts, and speak privately with the confident student after class to channel their enthusiasm into encouraging teammates rather than taking over.',
        saying:
          '"I love seeing your enthusiasm for this topic! To make sure your group gets the strongest ideas from everyone, let\'s assign clear roles and do a quick round where each person shares one idea before anyone speaks twice—what do you think about taking the role of facilitator to draw out your teammates\' views?"',
        goal: 'Ensure equitable participation across the group, empower quieter students to contribute safely, and teach confident learners collaborative leadership and active listening skills.',
        structureNoteVi: 'Ghi nhận sự nhiệt tình của học sinh tự tin trước để tránh phản kháng, đồng thời thiết lập luân phiên lượt nói và phân vai cụ thể.',
      },
    ],
    suggestedVocabIds: ['participate', 'collaborate', 'respectful', 'supportive', 'encourage', 'clarify'],
    suggestedPatternIds: ['act-6', 'say-4', 'say-6', 'goal-3', 'goal-4'],
  },
  {
    id: 'prac-9',
    code: 'Practice 9',
    titleVi: 'Học sinh chế giễu phát âm tiếng Anh của bạn cùng lớp trong giờ nói',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Disruption',
    problemCount: 1,
    problemNoteVi: '1 vấn đề: Hành vi thiếu tôn trọng (chế giễu phát âm bạn) gây tổn thương và mất an toàn tâm lý trong lớp học ngoại ngữ.',
    promptEn:
      'During an English speaking activity, a student laughs at and mocks a classmate\'s pronunciation in front of the group, causing the classmate to look embarrassed and stop speaking. What should you do?',
    promptVi:
      'Trong một hoạt động luyện nói tiếng Anh, một học sinh cười cợt và chế giễu cách phát âm của bạn cùng lớp trước nhóm, khiến bạn kia tỏ ra xấu hổ và ngừng nói. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề: Bảo vệ an toàn tâm lý & chấn chỉnh tôn trọng)',
        action:
          'Address the comment calmly and immediately in class by reaffirming that mistakes are a natural part of language learning, check in quietly with the embarrassed student to reassure and encourage them, and hold a brief private one-on-one conversation after class with the student who mocked to reinforce respectful behavior and empathy.',
        saying:
          '"Let\'s pause for a moment—in this classroom, every voice deserves respect, and making pronunciation mistakes is how we all grow in English. After class, let\'s talk briefly: how would you feel if someone laughed while you were trying to speak a new language? Let\'s make sure we encourage rather than discourage our classmates."',
        goal: 'Protect emotional safety so students are not afraid to speak English, reinforce zero tolerance for mockery, and build a respectful, supportive classroom community.',
        structureNoteVi: 'Can thiệp ngay lúc xảy ra để bảo vệ học sinh bị chế giễu bằng thông điệp chung, sau đó gặp riêng 1-1 học sinh vi phạm để giáo dục sự đồng cảm.',
      },
    ],
    suggestedVocabIds: ['respectful', 'supportive', 'encourage', 'reinforce', 'maintain', 'one-on-one'],
    suggestedPatternIds: ['act-1', 'act-4', 'say-6', 'goal-2', 'goal-3'],
  },
  {
    id: 'prac-10',
    code: 'Practice 10',
    titleVi: 'Hai học sinh làm xong bài sớm đi lại nói chuyện ồn ào, làm phiền các bạn đang làm bài',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Disruption',
    problemCount: 2,
    problemNoteVi: '2 vấn đề riêng biệt: (1) Học sinh làm xong sớm thiếu nhiệm vụ thử thách mở rộng & (2) Đi lại nói chuyện ồn ào làm phiền các bạn đang tập trung.',
    promptEn:
      'During an individual writing task, two fast finishers complete their work ten minutes early. Instead of staying seated, they stand up, walk around the room, and chat loudly, distracting classmates who are still concentrating. What should you do?',
    promptVi:
      'Trong một bài tập viết cá nhân, hai học sinh làm nhanh hoàn thành bài sớm hơn 10 phút. Thay vì ngồi yên tại chỗ, các em đứng dậy đi lại quanh lớp và nói chuyện lớn tiếng, làm xao nhãng các bạn khác đang tập trung làm bài. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Vấn đề 1: Học sinh hoàn thành sớm cần nhiệm vụ mở rộng phù hợp',
        action:
          'Acknowledge their quick completion quietly and give them a meaningful extension task (such as peer-editing, self-checking with a checklist, or a challenge prompt) and establish an "early finisher station" routine for future lessons.',
        saying:
          '"Great job finishing your draft early! Since you have extra time, let\'s put your skills to work—please choose one challenge task from our early-finisher folder or review your essay using the self-check rubric."',
        goal: 'Keep fast learners productively engaged with purposeful challenge tasks rather than leaving them idle.',
        structureNoteVi: 'Công nhận tốc độ làm bài và giao nhiệm vụ mở rộng có ích (extension task) để học sinh không bị rảnh rỗi.',
      },
      {
        labelVi: 'Vấn đề 2: Đi lại và nói chuyện ồn ào làm phiền các bạn đang làm bài',
        action:
          'Quietly signal the two students to return to their seats immediately, and at the start of the next class or transition, reinforce the class expectation for silent independent work time.',
        saying:
          '"Please return to your seats and keep your voices down—your classmates are still concentrating on their writing, and we want everyone to have a quiet space to finish."',
        goal: 'Stop the classroom disturbance immediately and maintain a calm, focused, and respectful learning environment for peers who need full work time.',
        structureNoteVi: 'Nhắc nhẹ quay về chỗ ngay lập tức để bảo vệ sự tập trung cho các bạn còn lại và củng cố nề nếp làm việc độc lập.',
      },
    ],
    suggestedVocabIds: ['disturb', 'distracted', 'disruptive', 'reinforce', 'maintain', 'respectful'],
    suggestedPatternIds: ['act-4', 'act-5', 'say-6', 'goal-3', 'goal-5'],
  },
  {
    id: 'prac-11',
    code: 'Practice 11',
    titleVi: 'Học sinh khá giỏi đột ngột thiếu 3 bài tập về nhà liên tiếp và ngừng phát biểu',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Homework',
    problemCount: 2,
    problemNoteVi: '2 vấn đề riêng biệt: (1) Sự sa sút đột ngột và thu mình của học sinh (tìm hiểu nguyên nhân tâm lý/cá nhân) & (2) Lập kế hoạch bù 3 bài tập về nhà bị thiếu.',
    promptEn:
      'A usually strong and active student suddenly misses three homework deadlines in a row and stops participating in class discussions. What should you do to address both their disengagement and the missing assignments?',
    promptVi:
      'Một học sinh vốn học tốt và năng nổ đột nhiên bỏ lỡ hạn nộp bài tập về nhà ba lần liên tiếp và ngừng tham gia thảo luận trên lớp. Bạn nên làm gì để giải quyết cả sự chán nản/thu mình lẫn các bài tập còn thiếu của em ấy?',
    frames: [
      {
        labelVi: 'Vấn đề 1: Sự thu mình và giảm tham gia đột ngột trên lớp',
        action:
          'Schedule a supportive one-on-one meeting after class, start by noting how much you value their usual contributions, express genuine concern for their well-being, and ask open-ended questions to learn if they are facing personal or academic stress.',
        saying:
          '"I\'ve noticed you\'ve been unusually quiet in class recently, and I miss hearing your insights. Is there something going on outside class or something feeling overwhelming right now? I\'m here to listen and support you."',
        goal: 'Uncover the underlying personal or academic causes behind the sudden change, build trust, and show the student they are cared for as a person.',
        structureNoteVi: 'Hẹn gặp 1-1 đầy thấu cảm, ghi nhận năng lực vốn có và hỏi mở để tìm nguyên nhân gốc rễ.',
      },
      {
        labelVi: 'Vấn đề 2: Xử lý 3 bài tập về nhà bị thiếu và lộ trình bắt kịp',
        action:
          'Collaborate with the student to prioritize the three missing assignments, break them into a realistic step-by-step catch-up schedule with adjusted interim deadlines, and check in briefly mid-week to monitor progress.',
        saying:
          '"Don\'t worry about doing all three assignments in one night—let\'s look at the key tasks together and set two manageable deadlines this week so you can catch up without feeling burned out."',
        goal: 'Reduce overwhelm, restore a sense of control and accountability, and help the student regain academic momentum smoothly.',
        structureNoteVi: 'Cùng lập kế hoạch bù bài khả thi theo từng mốc nhỏ thay vì phạt điểm 0 hàng loạt gây nản chí.',
      },
    ],
    suggestedVocabIds: ['disengaged', 'participate', 'underlying', 'schedule', 'one-on-one', 'express-concern', 'open-ended', 'supportive'],
    suggestedPatternIds: ['act-1', 'act-2', 'act-3', 'act-5', 'say-1', 'say-3', 'say-7', 'goal-1', 'goal-2'],
  },
  {
    id: 'prac-12',
    code: 'Practice 12',
    titleVi: 'Nhiều học sinh quay lại lớp trễ 10 phút sau giờ ra chơi và nói chuyện ồn ào',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Tardiness',
    problemCount: 2,
    problemNoteVi: '2 vấn đề riêng biệt: (1) Nề nếp quay lại lớp đúng giờ sau giờ giải lao & (2) Hành vi vào lớp ồn ào làm gián đoạn bài giảng đang diễn ra.',
    promptEn:
      'Every day after the mid-class break, several students return to the classroom ten minutes late and immediately chat with friends while unpacking their bags, disrupting the lesson you have already resumed. What should you do?',
    promptVi:
      'Mỗi ngày sau giờ nghỉ giải lao giữa buổi, một số học sinh quay lại lớp trễ 10 phút và lập tức nói chuyện với bạn bè trong khi lấy sách vở, làm gián đoạn bài giảng mà bạn đã bắt đầu lại. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Vấn đề 1: Khắc phục thói quen quay lại lớp trễ sau giờ ra chơi',
        action:
          'Speak briefly with the group after class to learn why they are consistently delayed after break, then start the next class by resetting a clear post-break punctuality routine—such as a two-minute warning chime or starting each post-break segment with a quick warm-up check.',
        saying:
          '"I\'ve noticed several of you returning ten minutes after break each day—what has been delaying you? Moving forward, let\'s agree that break ends right at the bell so we can all begin the second half together on schedule."',
        goal: 'Identify practical causes of post-break lateness and build shared responsibility for punctuality and respecting instructional time.',
        structureNoteVi: 'Tìm hiểu nguyên nhân trễ tập thể và thiết lập mốc khởi động ngay sau giờ ra chơi để tăng tính đúng giờ.',
      },
      {
        labelVi: 'Vấn đề 2: Vào lớp muộn nhưng vẫn nói chuyện ồn ào gây gián đoạn',
        action:
          'Establish and model a silent late-entry routine where any student arriving after the lesson resumes must enter quietly through the nearest door, take their seat without talking, and catch up quietly with a neighbor during the next pause.',
        saying:
          '"If you ever return after we have started, please enter quietly, unpack silently, and join the activity without chatting so we don\'t disrupt classmates who are already focused."',
        goal: 'Eliminate noisy transitions and maintain a calm, focused, and respectful learning environment for the rest of the class.',
        structureNoteVi: 'Quy định rõ quy trình vào lớp im lặng (silent re-entry) tách biệt với vấn đề trễ giờ.',
      },
    ],
    suggestedVocabIds: ['punctual', 'disturb', 'disruptive', 'reinforce', 'maintain', 'respectful'],
    suggestedPatternIds: ['act-3', 'act-4', 'say-3', 'say-6', 'goal-3', 'goal-4'],
  },
  {
    id: 'prac-13',
    code: 'Practice 13',
    titleVi: 'Học sinh tức giận cho rằng giáo viên chấm điểm thiếu công bằng so với bạn cùng nhóm',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Grade Dispute',
    problemCount: 1,
    problemNoteVi: '1 vấn đề + cảm xúc bức xúc: Học sinh cho rằng điểm thuyết trình nhóm không công bằng -> giữ bình tĩnh, mời trao đổi riêng và đối chiếu bảng tiêu chí (rubric).',
    promptEn:
      'Right after group presentation grades are released, an angry student approaches your desk and accuses you of grading unfairly compared to a teammate who received a higher score. What should you do?',
    promptVi:
      'Ngay sau khi công bố điểm bài thuyết trình nhóm, một học sinh tức giận tiến đến bàn giáo viên và cáo buộc bạn chấm điểm thiếu công bằng so với một bạn cùng nhóm được điểm cao hơn. Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề + giải tỏa cảm xúc)',
        action:
          'Stay calm and avoid debating in front of the class, invite the student to talk privately after class or during office hours when both are settled, listen respectfully to their specific concerns, walk through both the group and individual sections of the presentation rubric objectively, and explain concrete steps to strengthen their next speaking performance.',
        saying:
          '"I hear that you\'re frustrated about your presentation score, and I take fairness very seriously. Let\'s sit down privately after class so I can walk through the grading rubric with you line by line, explain how the individual delivery and content criteria were scored, and look at how you can earn full points next time."',
        goal: 'De-escalate emotional tension respectfully, demonstrate transparency and fairness through objective rubric criteria, and turn a grade dispute into constructive academic feedback.',
        structureNoteVi: 'Không tranh luận tay đôi trước lớp; hạ nhiệt bằng thái độ tôn trọng, hẹn gặp riêng đối chiếu Rubric minh bạch.',
      },
    ],
    suggestedVocabIds: ['rubric', 'clarify', 'conflict', 'one-on-one', 'respectful', 'supportive'],
    suggestedPatternIds: ['act-1', 'act-8', 'say-2', 'say-7', 'goal-5'],
  },
  {
    id: 'prac-14',
    code: 'Practice 14',
    titleVi: 'Học sinh công khai từ chối làm việc với bạn được phân công vì sợ phải gánh hết bài',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Group Conflict',
    problemCount: 1,
    problemNoteVi: '1 vấn đề: Học sinh từ chối ghép cặp công khai vì từng phải làm hết việc -> lắng nghe riêng tư, thiết lập phân công minh bạch và quy chế đánh giá đóng góp cá nhân.',
    promptEn:
      'When you assign pairs for a collaborative project, one student openly refuses to work with their assigned partner, saying in front of the class, "I always end up doing all the work myself." What should you do?',
    promptVi:
      'Khi bạn phân cặp cho một dự án hợp tác, một học sinh công khai từ chối làm việc với bạn được ghép cùng và nói trước cả lớp: "Em lúc nào cũng phải tự làm hết mọi việc một mình." Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề: Xử lý từ chối ghép cặp & phân công công bằng)',
        action:
          'Keep the class moving calmly without turning the moment into a public argument, step aside for a brief private conversation with the two students, acknowledge the student\'s concern about fairness while reminding them of respectful communication, and introduce a shared task checklist with individual accountability checkpoints so both partners contribute equally.',
        saying:
          '"Let\'s step aside for a minute so we can talk respectfully. I understand it\'s frustrating when group work feels uneven, and I want both of you to share the workload fairly—let\'s write down who is responsible for each section and include a quick individual check-in halfway through so nobody carries the project alone."',
        goal: 'Protect both students\' dignity, address past unfairness constructively, and teach equitable collaboration with clear accountability structures.',
        structureNoteVi: 'Tránh đôi co trước lớp; đồng cảm với nỗi lo "gánh team" nhưng giữ sự tôn trọng cho bạn cùng cặp bằng bảng phân việc có kiểm tra tiến độ.',
      },
    ],
    suggestedVocabIds: ['conflict', 'collaborate', 'respectful', 'clarify', 'supportive'],
    suggestedPatternIds: ['act-6', 'say-2', 'say-7', 'goal-3', 'goal-4'],
  },
  {
    id: 'prac-15',
    code: 'Practice 15',
    titleVi: 'Học sinh đứng hình, bật khóc và thì thầm "Em không làm được" khi thuyết trình cá nhân',
    sourceLabel: 'Thực hành bổ sung',
    topic: 'Disengagement',
    problemCount: 1,
    problemNoteVi: '1 vấn đề + khủng hoảng tâm lý tức thời: Học sinh hoảng loạn và khóc khi thuyết trình trước lớp -> bảo vệ thể diện ngay lập tức, cho phép tạm dừng và hỗ trợ từng bước.',
    promptEn:
      'In the middle of an individual presentation in front of the class, a student suddenly freezes, begins to tear up, and whispers, "I can\'t do this." What should you do?',
    promptVi:
      'Giữa lúc đang thuyết trình cá nhân trước cả lớp, một học sinh đột nhiên đứng hình, rưng rưng nước mắt và thì thầm: "Em không làm được đâu." Bạn nên làm gì?',
    frames: [
      {
        labelVi: 'Khung giải quyết thống nhất (1 vấn đề: Trấn an khẩn cấp & xây dựng lại tự tin)',
        action:
          'Respond warmly and immediately to relieve the pressure—invite the student to take a deep breath, quietly offer them the option to pause and continue later privately or with brief note cards, redirect the class smoothly to the next presenter or a short pair reflection, and meet one-on-one after class to reassure them and arrange a low-stress retry.',
        saying:
          '"It\'s completely okay—take a slow breath, there\'s no rush at all. Let\'s pause here for now so you can have a moment, and after class we\'ll find a comfortable way for you to share your work—whether with cue cards or just with me first."',
        goal: 'Protect the student\'s emotional safety and dignity in front of peers, ease acute speaking anxiety, and rebuild their confidence through supportive, step-by-step scaffolding.',
        structureNoteVi: 'Ưu tiên giải tỏa áp lực ngay lập tức trước lớp để bảo vệ lòng tự trọng, sau đó đồng hành 1-1 tìm phương án trình bày ít áp lực hơn.',
      },
    ],
    suggestedVocabIds: ['supportive', 'encourage', 'respectful', 'one-on-one', 'express-concern'],
    suggestedPatternIds: ['act-1', 'act-2', 'act-5', 'say-2', 'goal-2'],
  },
];
