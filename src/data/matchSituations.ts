import { MatchSituationSet } from '../types';
import { MATCH_SITUATION_SETS_EXTRA_1 } from './matchSituationsExtra1';
import { MATCH_SITUATION_SETS_EXTRA_2 } from './matchSituationsExtra2';

export const MATCH_SITUATION_SETS: MatchSituationSet[] = [
  {
    id: 'match-set-1',
    titleVi: 'Đề 1: Nền tảng & Ví dụ Mở rộng (Từ Kho Luyện Viết)',
    badgeVi: 'Từ Kho Luyện Viết',
    sourceType: 'from-practice',
    descriptionVi:
      '5 tình huống cốt lõi từ Slide bài giảng và Ví dụ mở rộng (mất tập trung dùng điện thoại, gian lận vì lo trượt, nhút nhát khi nói, xung đột nhóm, chán nản muốn bỏ cuộc).',
    actions: {
      A: {
        textEn:
          'Approach the group calmly, invite the two students to step aside for a brief private mediation so each can explain their view, and help them agree on clear, fair written roles.',
        textVi:
          'Tiến lại nhóm một cách bình tĩnh, mời hai học sinh tách ra trao đổi riêng ngắn gọn để mỗi em trình bày góc nhìn và giúp các em thống nhất vai trò rõ ràng, công bằng bằng văn bản.',
        mismatchNoteVi:
          'Hành động hòa giải riêng và phân chia vai trò bằng văn bản dành cho tình huống xung đột phân công việc giữa hai học sinh trong dự án nhóm (Câu 4).',
      },
      B: {
        textEn:
          'Meet the student privately after the test, acknowledge their hard work first, address the cheating clearly per policy, explore why they felt unprepared, and build a simple review checklist together.',
        textVi:
          'Gặp riêng học sinh sau bài kiểm tra, ghi nhận sự chăm chỉ trước, trao đổi rõ về hành vi gian lận theo quy định, tìm hiểu lý do em thấy chưa sẵn sàng và cùng lập checklist ôn tập.',
        mismatchNoteVi:
          'Hành động gặp riêng sau bài kiểm tra và lập kế hoạch ôn tập dành cho học sinh gian lận vì quá sợ trượt (Câu 2).',
      },
      C: {
        textEn:
          'Confiscate the student’s phone publicly in front of the whole class, deduct participation points immediately, and announce that anyone talking will receive detention.',
        textVi:
          'Tịch thu điện thoại công khai trước cả lớp, trừ điểm tham gia ngay lập tức và tuyên bố ai nói chuyện sẽ bị phạt ở lại sau giờ.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Xử phạt công khai và mang tính đối đầu dễ làm học sinh xấu hổ, phản kháng và không tìm ra nguyên nhân gốc rễ.',
      },
      D: {
        textEn:
          'Schedule a one-on-one meeting after class using open-ended questions to uncover why the student is distracted, and remind the whole class positively at the next lesson about phone and focus norms.',
        textVi:
          'Hẹn gặp riêng 1-1 sau giờ học với các câu hỏi mở để tìm nguyên nhân mất tập trung, đồng thời nhắc lại nội quy dùng điện thoại cho cả lớp một cách tích cực vào đầu buổi sau.',
        mismatchNoteVi:
          'Hành động kết hợp gặp riêng 1-1 và nhắc nội quy chung cả lớp dành cho học sinh mất tập trung xem điện thoại và nói chuyện riêng (Câu 1).',
      },
      E: {
        textEn:
          'Walk through the graded assignment alongside the scoring rubric after class so the student sees exactly where points were deducted and how to improve.',
        textVi:
          'Cùng học sinh đối chiếu bài làm với bảng tiêu chí chấm điểm (rubric) sau giờ học để em thấy rõ chỗ mất điểm và cách cải thiện.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Đây là hành động xử lý tranh chấp/thắc mắc điểm số dựa trên rubric, không khớp với 5 tình huống trong đề này.',
      },
      F: {
        textEn:
          'Praise the student’s strong written work privately after class, ask gently about speaking anxiety, and introduce low-pressure Think–Pair–Share steps before whole-class sharing.',
        textVi:
          'Khen ngợi riêng bài viết tốt của học sinh sau giờ học, hỏi nhẹ nhàng về nỗi lo khi nói và áp dụng hoạt động Think–Pair–Share ít áp lực trước khi chia sẻ trước lớp.',
        mismatchNoteVi:
          'Hành động khen bài viết và dùng Think–Pair–Share giảm áp lực dành cho học sinh trầm tính, lo âu khi phát biểu trước đám đông (Câu 3).',
      },
      G: {
        textEn:
          'Check in quietly during independent work, validate the student’s frustration without criticism, and break the challenging task into one small manageable first step together.',
        textVi:
          'Đến bên trao đổi nhỏ nhẹ trong giờ tự làm bài, thừa nhận cảm giác nản của em mà không chê trách và cùng em chia bài tập khó thành một bước nhỏ đầu tiên vừa sức.',
        mismatchNoteVi:
          'Hành động đồng cảm và chia nhỏ bài tập thành bước đầu vừa sức dành cho học sinh học yếu gục đầu, muốn bỏ cuộc vì bài quá khó (Câu 5).',
      },
    },
    goals: {
      I: {
        textEn:
          'Address the root causes of chronic tardiness constructively and set a quiet late-entry routine so peers are not disturbed.',
        textVi:
          'Giải quyết tận gốc nguyên nhân đi học muộn một cách xây dựng và tạo nếp vào lớp trễ yên lặng để không làm phiền các bạn.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Mục tiêu này thuộc về tình huống học sinh đi học muộn thường xuyên, không xuất hiện trong Đề 1.',
      },
      II: {
        textEn:
          'Uphold academic integrity with empathy, uncover the root causes of test anxiety, and guide the student toward honest, effective study habits.',
        textVi:
          'Bảo vệ tính trung thực học thuật một cách thấu cảm, tìm ra nguyên nhân lo âu thi cử và định hướng thói quen ôn tập hiệu quả, trung thực.',
        mismatchNoteVi:
          'Mục tiêu bảo vệ trung thực học thuật và tháo gỡ lo âu thi cử thuộc về tình huống gian lận trong bài kiểm tra (Câu 2).',
      },
      III: {
        textEn:
          'De-escalate the interpersonal conflict quickly without disrupting other teams, ensure both students feel heard, and strengthen fair collaboration.',
        textVi:
          'Hạ nhiệt xung đột nhanh chóng mà không ảnh hưởng các nhóm khác, giúp cả hai đều được lắng nghe và củng cố kỹ năng hợp tác công bằng.',
        mismatchNoteVi:
          'Mục tiêu hạ nhiệt xung đột và giúp cả hai được lắng nghe thuộc về tình huống hai học sinh tranh cãi khi chia việc nhóm (Câu 4).',
      },
      IV: {
        textEn:
          'Ease the student’s helplessness, show genuine care, and help them achieve a small early win to rebuild motivation and a growth mindset.',
        textVi:
          'Xoa dịu cảm giác bất lực của học sinh, thể hiện sự quan tâm chân thành và giúp em đạt một thành công nhỏ đầu tiên để khôi phục động lực.',
        mismatchNoteVi:
          'Mục tiêu xoa dịu sự bất lực và tạo thắng lợi nhỏ thuộc về tình huống học sinh học yếu chán nản, muốn bỏ cuộc (Câu 5).',
      },
      V: {
        textEn:
          'Understand the underlying reasons for the student’s distraction while reinforcing shared classroom norms for a respectful, focused environment.',
        textVi:
          'Hiểu nguyên nhân sâu xa khiến học sinh mất tập trung, đồng thời củng cố nội quy chung để duy trì môi trường học tập tôn trọng và tập trung.',
        mismatchNoteVi:
          'Mục tiêu tìm nguyên nhân mất tập trung và duy trì nội quy lớp thuộc về tình huống dùng điện thoại và nói chuyện riêng (Câu 1).',
      },
      VI: {
        textEn:
          'Enforce strict silence through immediate public penalties so other students fear breaking classroom rules.',
        textVi:
          'Áp đặt sự im lặng tuyệt đối bằng hình phạt công khai ngay lập tức để các học sinh khác sợ mà không dám vi phạm.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Dựa trên nỗi sợ và trừng phạt công khai trái với nguyên tắc sư phạm tôn trọng và hướng tới giải pháp.',
      },
      VII: {
        textEn:
          'Build the student’s confidence by recognizing their strengths, reduce speaking anxiety, and create a safe step-by-step path to participate.',
        textVi:
          'Xây dựng sự tự tin bằng cách ghi nhận điểm mạnh, giảm lo âu khi nói và tạo lộ trình từng bước an toàn để em tham gia phát biểu.',
        mismatchNoteVi:
          'Mục tiêu ghi nhận điểm mạnh và giảm lo âu phát biểu thuộc về tình huống học sinh nhút nhát, ngại nói trước lớp (Câu 3).',
      },
    },
    questions: [
      {
        number: 1,
        sourceSituationId: 'slide-sit-1',
        promptEn:
          'While teaching a lesson, you notice that one student frequently gets distracted, looking at their phone or talking to friends instead of joining discussions, which also disturbs classmates.',
        promptVi:
          'Trong khi đang giảng bài, bạn nhận thấy một học sinh thường xuyên mất tập trung, nhìn điện thoại hoặc nói chuyện với bạn thay vì thảo luận, gây ảnh hưởng đến các bạn khác.',
        correctAction: 'D',
        correctGoal: 'V',
        contextAnalysisVi:
          'Tình huống chứa 2 khía cạnh: (1) hành vi mất tập trung cá nhân lặp lại của một học sinh (có thể do chán, khó theo kịp bài hoặc chuyện riêng) và (2) tác động làm phiền cả lớp do điện thoại/nói chuyện.',
        pedagogicalBehaviorVi:
          'Giáo viên tách bạch xử lý: nói chuyện riêng 1-1 sau giờ học với thái độ quan tâm, không làm bẽ mặt trước lớp; đồng thời nhắc lại nội quy chung cho cả lớp bằng giọng tích cực ("we / let\'s").',
        whyCorrectVi:
          'Action D giải quyết trọn vẹn cả hai lớp vấn đề (gặp 1-1 hỏi mở + nhắc nội quy cả lớp), khớp hoàn toàn với Goal V là tìm hiểu nguyên nhân sâu xa và giữ môi trường tập trung.',
        notableVocab: [
          { word: 'underlying', ipa: '/ˌʌndəˈlaɪɪŋ/', meaningVi: 'sâu xa, tiềm ẩn (nguyên nhân gốc rễ)' },
          { word: 'one-on-one', ipa: '/ˌwʌn ɒn ˈwʌn/', meaningVi: 'trao đổi riêng tư một-một' },
          { word: 'disturb', ipa: '/dɪˈstɜːb/', meaningVi: 'làm phiền, gây xáo trộn' },
        ],
        notableGrammar: [
          {
            structure: 'open-ended questions (Wh-questions)',
            usageVi: 'Dùng câu hỏi mở ("What...", "How...") để học sinh tự chia sẻ nguyên nhân thay vì chỉ trả lời Có/Không.',
          },
          {
            structure: 'At the start of + time phrase + imperative / let’s',
            usageVi: 'Nêu rõ thời điểm hành động ("At the start of the next class...") và dùng "let’s" để tạo tinh thần hợp tác.',
          },
        ],
      },
      {
        number: 2,
        sourceSituationId: 'slide-sit-2',
        promptEn:
          'During a test, you see a student looking at a neighbor’s paper several times. Later you learn they studied hard but still felt unprepared and cheated out of desperation.',
        promptVi:
          'Trong bài kiểm tra, bạn thấy một học sinh liếc bài bạn bên cạnh nhiều lần. Sau đó bạn biết em đã học chăm nhưng vẫn thấy chưa sẵn sàng nên gian lận trong lúc tuyệt vọng.',
        correctAction: 'B',
        correctGoal: 'II',
        contextAnalysisVi:
          'Đây là 1 vấn đề (gian lận) đi kèm nguyên nhân tâm lý rõ ràng: học sinh không lười biếng mà bị lo âu thi cử và thiếu phương pháp ôn tập hiệu quả.',
        pedagogicalBehaviorVi:
          'Gặp riêng tư sau giờ kiểm tra, ghi nhận nỗ lực học tập trước để giảm phòng thủ, sau đó khẳng định dứt khoát ranh giới trung thực và cùng em xây dựng chiến lược ôn tập.',
        whyCorrectVi:
          'Action B kết hợp cân bằng giữa sự thấu cảm (ghi nhận nỗ lực, lập checklist) và tính nghiêm túc (xử lý gian lận theo quy định), gắn chặt với Goal II về bảo vệ liêm chính học thuật và tháo gỡ lo âu.',
        notableVocab: [
          { word: 'academic integrity', ipa: '/ˌækəˈdemɪk ɪnˈteɡrəti/', meaningVi: 'tính liêm chính / trung thực học thuật' },
          { word: 'desperation', ipa: '/ˌdespəˈreɪʃn/', meaningVi: 'sự tuyệt vọng, bế tắc' },
          { word: 'unprepared', ipa: '/ˌʌnprɪˈpeəd/', meaningVi: 'chưa chuẩn bị kỹ, chưa sẵn sàng' },
        ],
        notableGrammar: [
          {
            structure: 'Uphold X while doing Y',
            usageVi: 'Cấu trúc thể hiện sự cân bằng sư phạm: vừa giữ vững nguyên tắc (uphold integrity) vừa thể hiện thấu cảm (while showing empathy).',
          },
          {
            structure: 'Acknowledge + noun phrase, then address...',
            usageVi: 'Trình tự giao tiếp sandwich: ghi nhận điểm tích cực trước khi chỉ ra lỗi sai.',
          },
        ],
      },
      {
        number: 3,
        sourceSituationId: 'ext-1',
        promptEn:
          'During group discussions, a quiet student rarely speaks and avoids eye contact. Their written work is strong, yet they seem anxious whenever asked to share ideas aloud.',
        promptVi:
          'Trong thảo luận nhóm, một học sinh trầm tính ít nói và tránh giao tiếp bằng mắt. Dù bài viết rất tốt, em tỏ ra lo âu mỗi khi được mời phát biểu trước lớp.',
        correctAction: 'F',
        correctGoal: 'VII',
        contextAnalysisVi:
          'Học sinh không hề thiếu năng lực hay lười học (bài viết tốt), vấn đề nằm ở rào cản tâm lý và sự lo âu khi nói trước đám đông.',
        pedagogicalBehaviorVi:
          'Không ép gọi bất ngờ trước lớp; cần khẳng định năng lực viết để tạo điểm tựa tự tin, rồi thiết kế bước đệm an toàn (nói theo cặp trước khi nói trước cả lớp).',
        whyCorrectVi:
          'Action F khen bài viết và dùng Think–Pair–Share để hạ ngưỡng áp lực; Goal VII diễn đạt chính xác mục tiêu lấy điểm mạnh làm đòn bẩy giảm lo âu nói.',
        notableVocab: [
          { word: 'anxious', ipa: '/ˈæŋkʃəs/', meaningVi: 'lo âu, căng thẳng' },
          { word: 'low-pressure', ipa: '/ˌləʊ ˈpreʃə(r)/', meaningVi: 'ít áp lực, thoải mái' },
          { word: 'self-confidence', ipa: '/ˌself ˈkɒnfɪdəns/', meaningVi: 'sự tự tin vào bản thân' },
        ],
        notableGrammar: [
          {
            structure: 'Although + clause, main clause',
            usageVi: 'Diễn tả sự tương phản giữa năng lực viết tốt và sự lo âu khi nói.',
          },
          {
            structure: 'so (that) + clause of purpose',
            usageVi: 'Giải thích mục đích trực tiếp của kỹ thuật Think–Pair–Share giúp học sinh luyện tập an toàn.',
          },
        ],
      },
      {
        number: 4,
        sourceSituationId: 'ext-2',
        promptEn:
          'During a group project, two students begin arguing loudly over how to divide the workload and refuse to cooperate, slowing down the entire team.',
        promptVi:
          'Trong dự án nhóm, hai học sinh tranh cãi to tiếng về cách chia việc và từ chối hợp tác, làm chậm tiến độ của cả nhóm.',
        correctAction: 'A',
        correctGoal: 'III',
        contextAnalysisVi:
          'Xung đột công việc nhóm đang leo thang cảm xúc và gây ảnh hưởng đến các học sinh xung quanh; cần can thiệp nhanh nhưng giữ thể diện cho học sinh.',
        pedagogicalBehaviorVi:
          'Tách hai em khỏi đám đông một cách bình tĩnh để hòa giải ngắn, đảm bảo mỗi em được nói hết góc nhìn không bị ngắt lời và chốt lại bằng phân công văn bản rõ ràng.',
        whyCorrectVi:
          'Action A mô tả quy trình hòa giải 3 bước (bình tĩnh tách riêng – lắng nghe – phân vai công bằng) tương ứng trực tiếp với Goal III (hạ nhiệt nhanh, đảm bảo lắng nghe, tăng hợp tác).',
        notableVocab: [
          { word: 'mediation', ipa: '/ˌmiːdiˈeɪʃn/', meaningVi: 'sự hòa giải, phân xử trung lập' },
          { word: 'de-escalate', ipa: '/ˌdiː ˈeskəleɪt/', meaningVi: 'hạ nhiệt, làm dịu căng thẳng' },
          { word: 'workload', ipa: '/ˈwɜːkləʊd/', meaningVi: 'khối lượng công việc' },
        ],
        notableGrammar: [
          {
            structure: 'invite + O + to-V so (that) + clause',
            usageVi: 'Lời mời lịch sự nhưng dứt khoát giúp tách học sinh khỏi tình huống căng thẳng.',
          },
        ],
      },
      {
        number: 5,
        sourceSituationId: 'ext-3',
        promptEn:
          'While working on a tough exercise, a struggling student puts their head down, stops trying, and says they will never understand the subject.',
        promptVi:
          'Khi làm bài tập khó, một học sinh học yếu gục đầu xuống bàn, ngừng cố gắng và nói mình sẽ không bao giờ hiểu nổi môn này.',
        correctAction: 'G',
        correctGoal: 'IV',
        contextAnalysisVi:
          'Học sinh rơi vào trạng thái bất lực tập nhiễm (learned helplessness) và tự ti vì nhiệm vụ hiện tại vượt quá khả năng xử lý cùng lúc.',
        pedagogicalBehaviorVi:
          'Không quát mắng sự lười biếng; giáo viên lại gần nhỏ nhẹ, thừa nhận cảm giác khó khăn là bình thường và chia nhỏ nhiệm vụ xuống mức khả thi ngay lập tức.',
        whyCorrectVi:
          'Action G hướng dẫn chia nhỏ bài tập thành bước đầu tiên vừa sức (scaffolding), khớp hoàn toàn với Goal IV là xoa dịu bất lực và tạo một thắng lợi nhỏ để lấy lại tư duy phát triển.',
        notableVocab: [
          { word: 'helplessness', ipa: '/ˈhelpləsnəs/', meaningVi: 'cảm giác bất lực, bó tay' },
          { word: 'validate', ipa: '/ˈvælɪdeɪt/', meaningVi: 'thừa nhận, đồng cảm với cảm xúc' },
          { word: 'growth mindset', ipa: '/ˌɡrəʊθ ˈmaɪndset/', meaningVi: 'tư duy phát triển (tin mình có thể tiến bộ)' },
        ],
        notableGrammar: [
          {
            structure: 'without + V-ing',
            usageVi: 'Nhấn mạnh cách giáo viên đồng cảm mà không phê phán ("validate frustration without criticizing").',
          },
          {
            structure: 'break A into B',
            usageVi: 'Cụm động từ đặc trưng của phương pháp sư phạm chia nhỏ nhiệm vụ khó.',
          },
        ],
      },
    ],
  },
  {
    id: 'match-set-2',
    titleVi: 'Đề 2: Thực hành Bổ sung 1–5 (Từ Kho Luyện Viết)',
    badgeVi: 'Từ Kho Luyện Viết',
    sourceType: 'from-practice',
    descriptionVi:
      '5 tình huống trong bộ Practice 1–5: gây rối lặp lại, thiếu BTVN do không hiểu đề, đi học muộn kéo dài, thắc mắc điểm số vì không rõ rubric, và chán nản với phương pháp dạy mới.',
    actions: {
      A: {
        textEn:
          'Meet privately after class, validate the student’s effort calmly, walk through their work side by side with the grading rubric, and show how to apply the feedback next time.',
        textVi:
          'Gặp riêng sau giờ học, bình tĩnh ghi nhận nỗ lực của em, đối chiếu bài làm từng mục theo rubric chấm điểm và chỉ cách vận dụng góp ý cho bài sau.',
        mismatchNoteVi:
          'Hành động đối chiếu bài làm với rubric sau giờ học thuộc về tình huống học sinh buồn bã vì điểm số chưa phản ánh nỗ lực (Câu 4).',
      },
      B: {
        textEn:
          'Cancel the new teaching strategy immediately and announce a surprise graded quiz to force students to pay attention in class.',
        textVi:
          'Hủy bỏ ngay phương pháp dạy mới và thông báo một bài kiểm tra lấy điểm đột xuất để ép học sinh tập trung.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Phản ứng cực đoan và dùng kiểm tra như hình phạt sẽ khiến học sinh càng thêm chán nản, mất động lực.',
      },
      C: {
        textEn:
          'Pause new material briefly to model one worked example step by step, and establish a routine of posting written instructions plus starting the first item in the last five minutes of class.',
        textVi:
          'Tạm dừng kiến thức mới để làm mẫu từng bước một ví dụ, đồng thời tạo nếp đăng hướng dẫn rõ và cho làm thử câu đầu trong 5 phút cuối giờ.',
        mismatchNoteVi:
          'Hành động làm mẫu ví dụ và chỉnh thói quen giao bài cuối giờ thuộc về tình huống nhiều học sinh không làm BTVN vì không hiểu đề (Câu 2).',
      },
      D: {
        textEn:
          'Collect quick anonymous exit-ticket feedback to find what feels boring, adapt lessons with interactive variety, and chunk in-class tasks into timed steps with partner check-ins.',
        textVi:
          'Thu phiếu phản hồi ẩn danh ngắn cuối giờ để biết điểm nhàm chán, điều chỉnh bài dạy sinh động hơn và chia nhỏ hoạt động lớp thành từng chặng có bạn kiểm tra chéo.',
        mismatchNoteVi:
          'Hành động lấy phản hồi ẩn danh và chia nhỏ hoạt động theo chặng thời gian thuộc về tình huống học sinh thiếu gắn kết với phương pháp mới (Câu 5).',
      },
      E: {
        textEn:
          'Pause briefly without arguing publicly, then hold a calm private meeting with those students right after class to unpack why they keep talking and agree on new seating or behavior expectations.',
        textVi:
          'Tạm dừng ngắn gọn không tranh cãi giữa lớp, rồi họp riêng bình tĩnh ngay sau buổi học để tìm lý do nói chuyện lặp lại và thống nhất chỗ ngồi hoặc kỳ vọng hành vi.',
        mismatchNoteVi:
          'Hành động họp riêng ngay sau giờ để thống nhất chỗ ngồi và hành vi thuộc về nhóm học sinh liên tục ngắt lời dù đã nhắc (Câu 1).',
      },
      F: {
        textEn:
          'Invite two arguing teammates to step into the hallway for private mediation and ask them to sign a shared project role list.',
        textVi:
          'Mời hai bạn đang cãi nhau ra hành lang hòa giải riêng và yêu cầu ký danh sách phân chia vai trò dự án.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Đây là hành động hòa giải xung đột làm việc nhóm, không phải nội dung của 5 tình huống trong Đề 2.',
      },
      G: {
        textEn:
          'Schedule a focused one-on-one check-in to uncover real obstacles behind repeated lateness, set a quiet back-seat entry routine, and agree on a realistic punctuality goal.',
        textVi:
          'Hẹn gặp 1-1 tìm hiểu trở ngại thực sự gây đi muộn kéo dài, thống nhất quy trình vào cửa sau yên lặng và đặt mục tiêu đúng giờ khả thi.',
        mismatchNoteVi:
          'Hành động tìm nguyên nhân đi muộn và tạo nếp vào lớp không gây ồn thuộc về học sinh thường xuyên đi học muộn (Câu 3).',
      },
    },
    goals: {
      I: {
        textEn:
          'Clarify task expectations immediately, rebuild a reliable homework support routine, and prevent recurring incomplete assignments.',
        textVi:
          'Làm rõ kỳ vọng bài tập ngay lập tức, xây dựng nếp hỗ trợ làm bài đáng tin cậy và ngăn chặn việc thiếu BTVN lặp lại.',
        mismatchNoteVi:
          'Mục tiêu làm rõ yêu cầu và tạo nếp hỗ trợ BTVN thuộc về tình huống học sinh không làm bài tập vì không hiểu hướng dẫn (Câu 2).',
      },
      II: {
        textEn:
          'Deter chronic lateness by locking the classroom door after five minutes so tardy students learn a strict lesson.',
        textVi:
          'Răn đe việc đi muộn bằng cách khóa cửa lớp sau 5 phút để học sinh đi trễ nhớ bài học nghiêm khắc.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Khóa cửa loại trừ học sinh khỏi lớp tước quyền học tập và không giải quyết nguyên nhân thực tế.',
      },
      III: {
        textEn:
          'Acknowledge the student’s effort, make grading criteria transparent, and turn disappointment into a clear plan for future improvement.',
        textVi:
          'Ghi nhận nỗ lực của học sinh, minh bạch hóa tiêu chí chấm điểm và biến sự thất vọng thành kế hoạch cải thiện rõ ràng.',
        mismatchNoteVi:
          'Mục tiêu minh bạch tiêu chí chấm điểm thuộc về tình huống học sinh buồn vì điểm số không như kỳ vọng (Câu 4).',
      },
      IV: {
        textEn:
          'Stop ongoing disruption without escalating tension in front of the class and reinforce respectful norms so everyone can concentrate.',
        textVi:
          'Chấm dứt sự gián đoạn kéo dài mà không làm căng thẳng trước lớp và củng cố chuẩn mực tôn trọng để cả lớp tập trung.',
        mismatchNoteVi:
          'Mục tiêu dừng gián đoạn không gây căng thẳng công khai thuộc về tình huống học sinh liên tục nói chuyện, ngắt lời (Câu 1).',
      },
      V: {
        textEn:
          'Protect exam security and teach the student why copying from peers violates academic honesty.',
        textVi:
          'Bảo vệ tính an toàn kỳ thi và dạy học sinh hiểu vì sao nhìn bài bạn vi phạm trung thực học thuật.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Thuộc về tình huống gian lận kiểm tra, không có trong 5 tình huống của Đề 2.',
      },
      VI: {
        textEn:
          'Address chronic tardiness constructively, minimize distractions for peers, and help the student build personal accountability.',
        textVi:
          'Giải quyết thói quen đi muộn một cách xây dựng, giảm xao nhãng cho bạn bè và rèn tinh thần tự chịu trách nhiệm.',
        mismatchNoteVi:
          'Mục tiêu giảm xao nhãng khi vào trễ và rèn tính đúng giờ thuộc về tình huống học sinh thường xuyên đi muộn (Câu 3).',
      },
      VII: {
        textEn:
          'Show that student feedback is valued, adapt teaching to restore curiosity, and make in-class tasks manageable to boost completion.',
        textVi:
          'Cho thấy ý kiến học sinh được trân trọng, điều chỉnh cách dạy để khơi lại hứng thú và giúp bài tập lớp vừa sức để tăng tỷ lệ hoàn thành.',
        mismatchNoteVi:
          'Mục tiêu lắng nghe phản hồi và chia nhỏ nhiệm vụ trên lớp thuộc về tình huống học sinh chán phương pháp mới (Câu 5).',
      },
    },
    questions: [
      {
        number: 1,
        sourceSituationId: 'prac-1',
        promptEn:
          'A few students consistently interrupt and talk while you are teaching. Even after your reminders to stay quiet, they keep disrupting the lesson and making it hard for others to concentrate.',
        promptVi:
          'Một vài học sinh liên tục ngắt lời và nói chuyện khi bạn đang giảng. Dù đã được nhắc giữ trật tự, các em vẫn tiếp tục làm gián đoạn khiến bạn khác khó tập trung.',
        correctAction: 'E',
        correctGoal: 'IV',
        contextAnalysisVi:
          'Lời nhắc công khai giữa giờ không còn hiệu quả với nhóm nhỏ này; nếu tiếp tục đôi co trước lớp sẽ biến thành cuộc đấu quyền lực và làm mất thêm thời gian của cả lớp.',
        pedagogicalBehaviorVi:
          'Dừng ngắn lấy lại chú ý, tránh tranh luận trước tập thể và xử lý dứt điểm bằng cuộc họp riêng ngay sau giờ học kèm giải pháp cụ thể (đổi chỗ ngồi, cam kết hành vi).',
        whyCorrectVi:
          'Action E giữ bình tĩnh trên lớp và xử lý sâu ngay sau giờ học; Goal IV nêu đúng trọng tâm dừng gián đoạn mà không đẩy căng thẳng leo thang.',
        notableVocab: [
          { word: 'consistently', ipa: '/kənˈsɪstəntli/', meaningVi: 'liên tục, lặp đi lặp lại' },
          { word: 'escalate', ipa: '/ˈeskəleɪt/', meaningVi: 'làm leo thang (căng thẳng)' },
          { word: 'reinforce', ipa: '/ˌriːɪnˈfɔːs/', meaningVi: 'củng cố, tăng cường' },
        ],
        notableGrammar: [
          {
            structure: 'Despite + V-ing / noun phrase',
            usageVi: 'Nêu sự việc nhắc nhở đã diễn ra nhưng hành vi vẫn tiếp diễn ("Despite reminding them...").',
          },
        ],
      },
      {
        number: 2,
        sourceSituationId: 'prac-2',
        promptEn:
          'Many students did not complete the homework, claiming they did not understand the instructions or material. This is the second time this has happened this semester.',
        promptVi:
          'Nhiều học sinh không làm xong BTVN và cho biết không hiểu hướng dẫn hoặc kiến thức. Đây là lần thứ hai tình trạng này xảy ra trong học kỳ.',
        correctAction: 'C',
        correctGoal: 'I',
        contextAnalysisVi:
          'Khi số đông học sinh không hiểu bài, lỗi thường nằm ở độ rõ của hướng dẫn trên lớp; đồng thời việc lặp lại lần 2 cho thấy thiếu quy trình kiểm tra hiểu bài trước khi tan học.',
        pedagogicalBehaviorVi:
          'Không trách phạt cả lớp; tạm dừng để làm mẫu trực tiếp một ví dụ trên bảng và thiết lập thói quen làm trước câu đầu trong 5 phút cuối giờ.',
        whyCorrectVi:
          'Action C giải quyết cả hai nhánh: giảng lại bằng ví dụ mẫu + chỉnh quy trình giao bài cuối giờ; Goal I khớp hoàn toàn với việc làm rõ kỳ vọng và phòng ngừa tái diễn.',
        notableVocab: [
          { word: 'worked example', ipa: '/ˌwɜːkt ɪɡˈzɑːmpl/', meaningVi: 'ví dụ giải mẫu từng bước' },
          { word: 'recurring', ipa: '/rɪˈkɜːrɪŋ/', meaningVi: 'lặp đi lặp lại, tái diễn' },
          { word: 'clarify', ipa: '/ˈklærəfaɪ/', meaningVi: 'làm rõ, giải thích rõ' },
        ],
        notableGrammar: [
          {
            structure: 'step by step + before moving on',
            usageVi: 'Diễn tả trình tự sư phạm chậm rãi, kiểm tra mức độ hiểu trước khi sang nội dung mới.',
          },
        ],
      },
      {
        number: 3,
        sourceSituationId: 'prac-3',
        promptEn:
          'One student often arrives late to class. Despite earlier talks about punctuality, they keep entering late and distracting classmates.',
        promptVi:
          'Một học sinh thường xuyên đi học muộn. Dù đã trao đổi về tầm quan trọng của việc đúng giờ, em vẫn tiếp tục vào muộn và làm các bạn xao nhãng.',
        correctAction: 'G',
        correctGoal: 'VI',
        contextAnalysisVi:
          'Nhắc nhở chung chung về "tầm quan trọng của đúng giờ" không giúp học sinh vượt qua rào cản thực tế (phương tiện, lịch sinh hoạt, thói quen). Ngoài ra cần giảm thiểu xao nhãng cho lớp mỗi lần em đến muộn.',
        pedagogicalBehaviorVi:
          'Gặp 1-1 tìm rào cản cụ thể, kết hợp quy ước thực hành (vào cửa sau lặng lẽ, hỏi bài sau giờ) và đặt mục tiêu đúng giờ vừa sức.',
        whyCorrectVi:
          'Action G kết hợp tìm gốc rễ + quy trình vào muộn êm ái; Goal VI thể hiện rõ hai đích đến: giảm làm phiền lớp và xây dựng tính tự giác cho cá nhân.',
        notableVocab: [
          { word: 'chronic tardiness', ipa: '/ˈkrɒnɪk ˈtɑːdinəs/', meaningVi: 'tình trạng đi muộn kinh niên' },
          { word: 'punctuality', ipa: '/ˌpʌŋktʃuˈæləti/', meaningVi: 'tính đúng giờ' },
          { word: 'accountability', ipa: '/əˌkaʊntəˈbɪləti/', meaningVi: 'trách nhiệm cá nhân' },
        ],
        notableGrammar: [
          {
            structure: 'While + V-ing / clause, imperative',
            usageVi: 'Phân biệt giải pháp dài hạn (trong lúc khắc phục gốc rễ) và quy định tạm thời (hãy vào lớp lặng lẽ).',
          },
        ],
      },
      {
        number: 4,
        sourceSituationId: 'prac-4',
        promptEn:
          'After receiving feedback on an assignment, a student approaches you upset because they feel their grade does not reflect their hard work and they did not understand the expectations.',
        promptVi:
          'Sau khi nhận nhận xét bài tập, một học sinh buồn bã đến gặp bạn vì cảm thấy điểm không tương xứng với nỗ lực và em không hiểu rõ yêu cầu bài.',
        correctAction: 'A',
        correctGoal: 'III',
        contextAnalysisVi:
          'Học sinh bị tổn thương tâm lý vì cố gắng nhiều nhưng kết quả thấp do thiếu thông tin tiêu chí; nếu giáo viên phòng thủ hoặc gạt đi sẽ làm học sinh mất niềm tin vào tính công bằng.',
        pedagogicalBehaviorVi:
          'Lắng nghe và công nhận công sức trước, sau đó dùng bằng chứng khách quan là rubric chấm điểm để cùng soi từng tiêu chí, biến cảm xúc thất vọng thành hành động cải thiện.',
        whyCorrectVi:
          'Action A dùng rubric làm cầu nối minh bạch sau khi đồng cảm; Goal III nêu đúng tiến trình biến sự hụt hẫng thành lộ trình tiến bộ.',
        notableVocab: [
          { word: 'rubric', ipa: '/ˈruːbrɪk/', meaningVi: 'bảng tiêu chí chấm điểm' },
          { word: 'transparent', ipa: '/trænsˈpærənt/', meaningVi: 'minh bạch, rõ ràng' },
          { word: 'disappointed', ipa: '/ˌdɪsəˈpɔɪntɪd/', meaningVi: 'thất vọng, buồn bã' },
        ],
        notableGrammar: [
          {
            structure: 'turn A into B',
            usageVi: 'Diễn đạt tư duy sư phạm tích cực: biến điểm số chưa như ý thành cơ hội học tập.',
          },
        ],
      },
      {
        number: 5,
        sourceSituationId: 'prac-5',
        promptEn:
          'You have been trying a new teaching strategy, but many students appear bored, disengaged, and frequently fail to finish in-class activities.',
        promptVi:
          'Bạn đang áp dụng phương pháp dạy mới nhưng nhận thấy nhiều học sinh có vẻ chán nản, thiếu gắn kết và thường không làm xong hoạt động trên lớp.',
        correctAction: 'D',
        correctGoal: 'VII',
        contextAnalysisVi:
          'Tình huống có 2 vấn đề song hành: (1) phương pháp mới chưa hợp nhịp độ/sở thích học sinh và (2) nhiệm vụ trên lớp quá dài hoặc thiếu điểm kiểm soát tiến độ khiến học sinh làm không kịp.',
        pedagogicalBehaviorVi:
          'Cởi mở đón nhận phản hồi ẩn danh để điều chỉnh bài dạy linh hoạt, đồng thời chia nhỏ hoạt động thành các chặng thời gian ngắn có bạn đồng hành kiểm tra.',
        whyCorrectVi:
          'Action D xử lý đồng thời cả sự nhàm chán (exit ticket + điều chỉnh bài dạy) và việc làm không xong (chia chặng + cặp đôi); Goal VII phản ánh chính xác hai kết quả này.',
        notableVocab: [
          { word: 'disengaged', ipa: '/ˌdɪsɪnˈɡeɪdʒd/', meaningVi: 'thiếu gắn kết, thờ ơ' },
          { word: 'exit ticket', ipa: '/ˈeksɪt ˌtɪkɪt/', meaningVi: 'phiếu phản hồi nhanh cuối giờ' },
          { word: 'milestone', ipa: '/ˈmaɪlstəʊn/', meaningVi: 'cột mốc tiến độ' },
        ],
        notableGrammar: [
          {
            structure: 'chunk A into B with C',
            usageVi: 'Diễn đạt kỹ thuật chia nhỏ hoạt động kèm công cụ hỗ trợ nhịp độ.',
          },
        ],
      },
    ],
  },
  {
    id: 'match-set-3',
    titleVi: 'Đề 3: Kỷ luật Số & Tương tác Lớp học (Đề Sinh Mới)',
    badgeVi: 'Đề Sinh Mới',
    sourceType: 'generated',
    descriptionVi:
      '5 tình huống mới về quản lý lớp hiện đại: chơi game trên laptop, từ chối nhận góp ý bạn bè, một học sinh độc chiếm phát biểu, chê bai giọng tiếng Anh của bạn, và liên tục quên sách vở.',
    actions: {
      A: {
        textEn:
          'Ban all laptops for the rest of the semester for the entire class because one student played games during an exercise.',
        textVi:
          'Cấm toàn bộ lớp mang laptop trong suốt phần còn lại của học kỳ chỉ vì một học sinh chơi game trong giờ thực hành.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Trừng phạt tập thể và tước công cụ học tập của những học sinh nghiêm túc là phản sư phạm và thiếu công bằng.',
      },
      B: {
        textEn:
          'Thank the eager student warmly for their enthusiasm, then introduce structured turn-taking rules (such as wait time, cold-calling gently, or a two-turn token rule) and check in privately to encourage balanced participation.',
        textVi:
          'Cảm ơn sự nhiệt tình của học sinh năng nổ, sau đó áp dụng luật luân phiên phát biểu rõ ràng (thời gian chờ, thẻ lượt nói) và trao đổi riêng để khuyến khích sự chia sẻ công bằng.',
        mismatchNoteVi:
          'Hành động trân trọng sự nhiệt tình nhưng thiết lập luật lượt nói thuộc về tình huống một học sinh độc chiếm toàn bộ phần hỏi đáp (Câu 3).',
      },
      C: {
        textEn:
          'Walk quietly near the student’s desk and use a discreet cue to redirect them to the task tab, then speak privately after class to review digital focus rules and ask whether the task felt too easy or unclear.',
        textVi:
          'Đi nhẹ đến gần bàn và ra hiệu kín đáo để em quay lại thẻ bài tập, sau đó trao đổi riêng cuối giờ nhằm nhắc quy tắc dùng thiết bị và hỏi xem bài có quá dễ hoặc khó hiểu không.',
        mismatchNoteVi:
          'Hành động ra hiệu kín đáo quay lại tab học tập và hỏi riêng sau giờ thuộc về tình huống học sinh lén chơi game/lướt web trên laptop (Câu 1).',
      },
      D: {
        textEn:
          'Lend a spare copy discreetly so the student can follow today’s lesson without delay, then meet briefly after class to uncover why materials are forgotten and set up a simple packing checklist or locker plan.',
        textVi:
          'Cho mượn tài liệu dự phòng một cách tế nhị để em theo kịp tiết học ngay, rồi gặp ngắn sau giờ tìm hiểu nguyên nhân hay quên và lập checklist chuẩn bị đồ dùng.',
        mismatchNoteVi:
          'Hành động cho mượn sách tạm thời và lập checklist đồ dùng sau giờ thuộc về tình huống học sinh liên tục quên sách giáo khoa/vở (Câu 5).',
      },
      E: {
        textEn:
          'Search every student’s backpack before class starts to inspect whether they copied homework from classmates.',
        textVi:
          'Kiểm tra cặp sách của từng học sinh trước giờ vào lớp để xem có ai chép bài tập của bạn hay không.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Hành động xâm phạm riêng tư và thiếu tin tưởng học sinh, đồng thời không khớp với 5 tình huống trong Đề 3.',
      },
      F: {
        textEn:
          'Normalize peer review as a supportive draft step, provide structured sentence starters (e.g., “One strength is… / One question I have is…”), and speak privately with the student to separate feedback on writing from personal criticism.',
        textVi:
          'Bình thường hóa hoạt động góp ý chéo như bước hoàn thiện bản nháp, cung cấp mẫu câu nhận xét tích cực và gặp riêng giúp em tách biệt góp ý bài viết với phê phán cá nhân.',
        mismatchNoteVi:
          'Hành động cung cấp mẫu câu góp ý tích cực và trao đổi riêng thuộc về tình huống học sinh phản ứng gay gắt, từ chối nhận xét từ bạn (Câu 2).',
      },
      G: {
        textEn:
          'Step in immediately with a calm, firm reminder that all accents are respected in the classroom, support the speaker to finish, and speak privately afterward with the mocking student about empathy and class safety.',
        textVi:
          'Can thiệp ngay bằng lời nhắc bình tĩnh nhưng dứt khoát rằng mọi giọng điệu đều được tôn trọng, động viên bạn đang nói tiếp tục, rồi gặp riêng người trêu chọc để nói về sự thấu cảm.',
        mismatchNoteVi:
          'Hành động bảo vệ ngay người đang nói và giáo dục riêng về tôn trọng sự khác biệt thuộc về tình huống chê bai giọng phát âm của bạn (Câu 4).',
      },
    },
    goals: {
      I: {
        textEn:
          'Protect the targeted student’s dignity immediately, uphold an inclusive zero-mockery climate, and build genuine empathy and respect for linguistic diversity.',
        textVi:
          'Bảo vệ ngay lòng tự trọng của bạn bị trêu, giữ môi trường hòa nhập không chế giễu và bồi dưỡng sự tôn trọng đa dạng giọng nói.',
        mismatchNoteVi:
          'Mục tiêu bảo vệ lòng tự trọng và không khí lớp an toàn thuộc về tình huống chê bai giọng phát âm của bạn (Câu 4).',
      },
      II: {
        textEn:
          'Lower the student’s defensiveness, promote a constructive feedback culture, and help learners view peer suggestions as a helpful tool for growth.',
        textVi:
          'Giảm tâm lý phòng thủ, xây dựng văn hóa phản hồi mang tính xây dựng và giúp học sinh coi góp ý của bạn là công cụ cùng tiến bộ.',
        mismatchNoteVi:
          'Mục tiêu giảm phòng thủ và xây dựng văn hóa góp ý tích cực thuộc về tình huống từ chối nhận xét từ bạn cùng lớp (Câu 2).',
      },
      III: {
        textEn:
          'Silence outspoken students permanently for the rest of the term so they never answer questions again.',
        textVi:
          'Không bao giờ gọi những học sinh năng nổ phát biểu nữa trong suốt học kỳ để giữ trật tự.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Làm thui chột động lực của học sinh tích cực thay vì điều phối lượt nói công bằng.',
      },
      IV: {
        textEn:
          'Keep the student included in the current lesson while addressing organization habits constructively to foster independence and preparedness.',
        textVi:
          'Giúp học sinh vẫn theo kịp bài học hiện tại, đồng thời rèn thói quen sắp xếp đồ dùng để tăng tính tự lập và sẵn sàng.',
        mismatchNoteVi:
          'Mục tiêu không bỏ rơi em trong tiết học và rèn thói quen tự chuẩn bị thuộc về tình huống liên tục quên sách vở (Câu 5).',
      },
      V: {
        textEn:
          'Preserve the active student’s motivation while creating fair space for quieter classmates to voice their ideas and engage equally.',
        textVi:
          'Giữ được sự hứng khởi của học sinh năng nổ đồng thời mở ra không gian công bằng để các bạn trầm hơn cũng được lên tiếng.',
        mismatchNoteVi:
          'Mục tiêu giữ lửa cho bạn tích cực và tạo cơ hội cho cả lớp thuộc về tình huống một học sinh độc chiếm hỏi đáp (Câu 3).',
      },
      VI: {
        textEn:
          'Redirect off-task screen behavior smoothly without public disruption, identify whether boredom or confusion triggered it, and reinforce responsible device use.',
        textVi:
          'Điều hướng lại việc dùng màn hình sai mục đích một cách êm ái, tìm hiểu xem em chán hay bí bài và củng cố ý thức sử dụng thiết bị có trách nhiệm.',
        mismatchNoteVi:
          'Mục tiêu điều hướng êm ái hành vi dùng màn hình sai mục đích thuộc về tình huống chơi game/lướt web trên laptop (Câu 1).',
      },
      VII: {
        textEn:
          'Explain grading rubric criteria clearly so a student stops disputing their assignment score.',
        textVi:
          'Giải thích rõ tiêu chí chấm điểm để học sinh không còn thắc mắc điểm bài tập.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Liên quan đến xử lý điểm số/rubric, không xuất hiện trong 5 tình huống của Đề 3.',
      },
    },
    questions: [
      {
        number: 1,
        promptEn:
          'During a laptop-based guided practice activity, you notice a student secretly switching tabs to play an online game instead of completing the assignment.',
        promptVi:
          'Trong giờ thực hành trên laptop, bạn phát hiện một học sinh lén chuyển sang tab khác để chơi game trực tuyến thay vì làm bài tập được giao.',
        correctAction: 'C',
        correctGoal: 'VI',
        contextAnalysisVi:
          'Thiết bị cá nhân dễ gây xao nhãng khi giáo viên đứng cố định trên bục; học sinh có thể lén chơi game do thiếu hứng thú, bài quá dễ/khó hoặc thói quen tự quản lý yếu.',
        pedagogicalBehaviorVi:
          'Di chuyển tự nhiên tới gần (proximity control) và ra hiệu kín đáo giúp giữ nhịp lớp học không bị ngắt quãng, sau giờ mới hỏi nguyên nhân và nhắc thỏa thuận dùng thiết bị.',
        whyCorrectVi:
          'Action C áp dụng kiểm soát khoảng cách êm ái + trao đổi riêng; Goal VI phản ánh đúng hai đích: chỉnh hành vi dùng thiết bị và tìm nguyên nhân gốc.',
        notableVocab: [
          { word: 'discreet cue', ipa: '/dɪˈskriːt kjuː/', meaningVi: 'ám hiệu kín đáo, tế nhị' },
          { word: 'off-task', ipa: '/ˌɒf ˈtɑːsk/', meaningVi: 'lệch khỏi nhiệm vụ học tập' },
          { word: 'redirect', ipa: '/ˌriːdaɪˈrekt/', meaningVi: 'điều hướng lại sự tập trung' },
        ],
        notableGrammar: [
          {
            structure: 'instead of + V-ing',
            usageVi: 'Nêu sự đối lập giữa hành vi thực tế (chơi game) và nhiệm vụ mong đợi (làm bài).',
          },
        ],
      },
      {
        number: 2,
        promptEn:
          'During a peer-review writing workshop, a student gets defensive, rejects all suggestions from their partner, and refuses to revise their draft.',
        promptVi:
          'Trong buổi góp ý chéo bài viết, một học sinh tỏ ra phòng thủ, bác bỏ mọi gợi ý của bạn cặp và từ chối chỉnh sửa bản nháp.',
        correctAction: 'F',
        correctGoal: 'II',
        contextAnalysisVi:
          'Học sinh thường đồng nhất lời chê bài viết với việc chê bản thân mình, dẫn đến phản ứng tự vệ; đôi khi bạn góp ý diễn đạt quá thẳng thừng cũng làm tăng căng thẳng.',
        pedagogicalBehaviorVi:
          'Thiết kế khung lời nhận xét mang tính xây dựng cho cả lớp (sentence starters) và nói riêng giúp học sinh hiểu sửa bài là bước tự nhiên của người viết giỏi.',
        whyCorrectVi:
          'Action F trang bị mẫu câu góp ý an toàn và trò chuyện riêng tháo gỡ tâm lý; Goal II hướng tới giảm phòng thủ và nuôi dưỡng văn hóa phản hồi tích cực.',
        notableVocab: [
          { word: 'defensive', ipa: '/dɪˈfensɪv/', meaningVi: 'có thái độ phòng thủ, tự vệ' },
          { word: 'peer review', ipa: '/ˌpɪə rɪˈvjuː/', meaningVi: 'đánh giá/góp ý chéo giữa bạn học' },
          { word: 'constructive', ipa: '/kənˈstrʌktɪv/', meaningVi: 'mang tính xây dựng' },
        ],
        notableGrammar: [
          {
            structure: 'separate A from B',
            usageVi: 'Cấu trúc phân tách rõ hai khái niệm ("tách góp ý bài viết khỏi công kích cá nhân").',
          },
        ],
      },
      {
        number: 3,
        promptEn:
          'In class Q&A sessions, one confident student constantly calls out answers and interrupts classmates, leaving quieter students with little chance to speak.',
        promptVi:
          'Trong phần hỏi đáp trên lớp, một học sinh tự tin liên tục nói chen câu trả lời và ngắt lời các bạn, khiến những em trầm tính không có cơ hội phát biểu.',
        correctAction: 'B',
        correctGoal: 'V',
        contextAnalysisVi:
          'Học sinh năng nổ thường xuất phát từ sự hào hứng muốn thể hiện kiến thức, chứ không hẳn có ác ý. Nếu quát mắng thô bạo sẽ làm mất nhiệt huyết của em ấy.',
        pedagogicalBehaviorVi:
          'Khen ngợi tinh thần tích cực trước, rồi dùng cơ chế cấu trúc hóa lượt nói (Wait Time 5 giây, thẻ phát biểu) để điều phối công bằng cho cả lớp.',
        whyCorrectVi:
          'Action B giữ được thái độ trân trọng nhưng đặt luật chơi công bằng; Goal V cân bằng khéo léo giữa động lực cá nhân và quyền lên tiếng của tập thể.',
        notableVocab: [
          { word: 'monopolize', ipa: '/məˈnɒpəlaɪz/', meaningVi: 'độc chiếm (thời gian/cuộc nói chuyện)' },
          { word: 'turn-taking', ipa: '/ˈtɜːn ˌteɪkɪŋ/', meaningVi: 'sự luân phiên đến lượt' },
          { word: 'enthusiasm', ipa: '/ɪnˈθjuːziæzəm/', meaningVi: 'sự nhiệt tình, hăng hái' },
        ],
        notableGrammar: [
          {
            structure: 'leave + O + with + noun phrase',
            usageVi: 'Diễn tả hệ quả đối với các học sinh khác ("leaving quieter students with little chance...").',
          },
        ],
      },
      {
        number: 4,
        promptEn:
          'During an English speaking activity, a student laughs at a classmate’s accent and mimics their pronunciation, causing the speaker to stop talking in embarrassment.',
        promptVi:
          'Trong hoạt động nói tiếng Anh, một học sinh cười nhạo giọng của bạn và nhại lại phát âm, khiến bạn đang nói ngượng ngùng dừng hẳn lại.',
        correctAction: 'G',
        correctGoal: 'I',
        contextAnalysisVi:
          'Đây là hành vi vi phạm an toàn tâm lý nghiêm trọng trong lớp ngoại ngữ; cần can thiệp tức thì để nạn nhân thấy được bảo vệ, không để lớp học bình thường hóa việc chế giễu.',
        pedagogicalBehaviorVi:
          'Ngắt hành vi châm chọc ngay lập tức bằng thông điệp tôn trọng rõ ràng (không la hét), tiếp sức cho bạn đang nói, rồi xử lý giáo dục riêng về thấu cảm sau giờ.',
        whyCorrectVi:
          'Action G xử lý hai nhịp chuẩn mực (bảo vệ ngay tại chỗ + giáo dục riêng sau giờ), tương ứng trực tiếp với Goal I về an toàn lớp học và tôn trọng đa dạng ngôn ngữ.',
        notableVocab: [
          { word: 'mock', ipa: '/mɒk/', meaningVi: 'chế nhạo, giễu cợt' },
          { word: 'dignity', ipa: '/ˈdɪɡnəti/', meaningVi: 'phẩm giá, lòng tự trọng' },
          { word: 'inclusive', ipa: '/ɪnˈkluːsɪv/', meaningVi: 'hòa nhập, bao dung' },
        ],
        notableGrammar: [
          {
            structure: 'cause + O + to-V',
            usageVi: 'Mô tả tác động trực tiếp làm người khác thu mình lại ("causing the speaker to stop...").',
          },
        ],
      },
      {
        number: 5,
        promptEn:
          'A student repeatedly comes to class without their textbook, notebook, or pen, slowing down pair work and asking to borrow items every day.',
        promptVi:
          'Một học sinh nhiều lần đến lớp mà không mang sách giáo khoa, vở hay bút, làm chậm hoạt động cặp đôi và ngày nào cũng xin mượn đồ.',
        correctAction: 'D',
        correctGoal: 'IV',
        contextAnalysisVi:
          'Việc quên đồ dùng lặp đi lặp lại thường bắt nguồn từ kỹ năng tổ chức kém, lịch sinh hoạt bận rộn hoặc hoàn cảnh cá nhân, không nên chỉ mắng trước lớp làm mất thời gian học.',
        pedagogicalBehaviorVi:
          'Giải quyết nhanh nhu cầu trước mắt (cho mượn bộ dự phòng kín đáo) để em vẫn học được, sau giờ mới hỗ trợ thiết lập thói quen chuẩn bị đồ từ tối hôm trước.',
        whyCorrectVi:
          'Action D đảm bảo tiết học không bị gián đoạn đồng thời giải quyết tận gốc thói quen cá nhân; Goal IV nêu đúng mục tiêu hòa nhập hiện tại và rèn tính tự lập.',
        notableVocab: [
          { word: 'preparedness', ipa: '/prɪˈpeədnəs/', meaningVi: 'sự chuẩn bị sẵn sàng' },
          { word: 'spare copy', ipa: '/speə ˈkɒpi/', meaningVi: 'bản dự phòng' },
          { word: 'without delay', ipa: '/wɪˈðaʊt dɪˈleɪ/', meaningVi: 'ngay lập tức, không trì hoãn' },
        ],
        notableGrammar: [
          {
            structure: 'so (that) + S + can + V',
            usageVi: 'Nêu rõ mục đích thực tế của hành động cho mượn sách dự phòng.',
          },
        ],
      },
    ],
  },
  {
    id: 'match-set-4',
    titleVi: 'Đề 4: Tâm lý Học tập & Điều phối Nhóm (Đề Sinh Mới)',
    badgeVi: 'Đề Sinh Mới',
    sourceType: 'generated',
    descriptionVi:
      '5 tình huống mới về tâm lý và kỷ luật tiến độ: suy sụp tự tin sau điểm thấp, thì thầm chuyền giấy lúc giao việc, làm ẩu để xong trước, từ chối đổi nhóm, và hỏi lạc đề để câu giờ.',
    actions: {
      A: {
        textEn:
          'Explain the purpose of rotating teams calmly, pair the reluctant student with at least one supportive peer during transition, and check in briefly afterward to address social comfort.',
        textVi:
          'Giải thích nhẹ nhàng mục đích của việc luân chuyển nhóm, ghép học sinh e ngại với ít nhất một bạn cởi mở trong giai đoạn chuyển tiếp và hỏi thăm riêng sau giờ.',
        mismatchNoteVi:
          'Hành động giải thích mục đích đổi nhóm và hỗ trợ chuyển tiếp êm ái thuộc về tình huống học sinh phản đối đổi nhóm, chỉ muốn ngồi với bạn thân (Câu 4).',
      },
      B: {
        textEn:
          'Pause your instructions briefly, wait for eye contact before continuing, and ask a student to restate the directions—then speak privately later if whispering persists.',
        textVi:
          'Ngừng hướng dẫn một nhịp, chờ cả lớp hướng mắt lên mới nói tiếp và mời một học sinh nhắc lại yêu cầu — nếu còn thì thầm sẽ nhắc riêng sau giờ.',
        mismatchNoteVi:
          'Hành động tạm ngừng chờ chú ý và kiểm tra lại hướng dẫn thuộc về tình huống hai học sinh thì thầm, chuyền giấy lúc giáo viên đang giao việc (Câu 2).',
      },
      C: {
        textEn:
          'Read the student’s messy worksheet aloud to the class as a bad example so nobody else rushes carelessly.',
        textVi:
          'Đọc to bài làm cẩu thả của học sinh trước cả lớp làm ví dụ xấu để các bạn khác không dám làm ẩu.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Bêu xấu bài làm trước tập thể gây tổn thương nặng nề và phá vỡ lòng tin giữa thầy và trò.',
      },
      D: {
        textEn:
          'Acknowledge the off-topic question politely, park it on a “Question Parking Lot” board to revisit after class, and smoothly redirect attention back to the core lesson goal.',
        textVi:
          'Ghi nhận câu hỏi ngoài lề một cách lịch sự, đặt lên bảng “Bãi đỗ câu hỏi” để trao đổi cuối giờ và nhẹ nhàng kéo sự chú ý về mục tiêu chính của bài.',
        mismatchNoteVi:
          'Hành động dùng “Parking Lot” ghi nhận lịch sự và kéo về trọng tâm bài thuộc về tình huống học sinh hỏi lạc đề để câu giờ (Câu 5).',
      },
      E: {
        textEn:
          'Meet privately after class to normalize temporary setbacks, review the recent quiz to pinpoint one or two fixable errors, and set an achievable micro-goal for the next task.',
        textVi:
          'Gặp riêng sau giờ học để giúp em hiểu điểm thấp chỉ là bước lùi tạm thời, cùng rà lại bài kiểm tra tìm 1-2 lỗi sửa được ngay và đặt mục tiêu nhỏ khả thi cho bài tới.',
        mismatchNoteVi:
          'Hành động bình thường hóa vấp ngã và đặt mục tiêu nhỏ từ bài kiểm tra cũ thuộc về tình huống học sinh suy sụp tinh thần sau điểm thấp (Câu 1).',
      },
      F: {
        textEn:
          'Ask students to put away snacks and drinks immediately before entering the computer lab and review safety rules.',
        textVi:
          'Yêu cầu học sinh cất ngay đồ ăn thức uống trước khi vào phòng máy và nhắc lại nội quy an toàn.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Thuộc tình huống ăn uống trong phòng thí nghiệm/máy tính, không có trong Đề 4.',
      },
      G: {
        textEn:
          'Check the rushed work quietly with a self-check rubric, ask the student to verify two tricky items before submitting, and provide a meaningful extension prompt once quality is met.',
        textVi:
          'Cùng em rà lướt bài làm vội bằng checklist tự kiểm tra, yêu cầu soát lại 2 câu dễ sai trước khi nộp và giao thêm nhiệm vụ mở rộng thú vị khi đã đạt chất lượng.',
        mismatchNoteVi:
          'Hành động dùng checklist rà lỗi và mở rộng nhiệm vụ theo chất lượng thuộc về tình huống học sinh làm ẩu để xong đầu tiên (Câu 3).',
      },
    },
    goals: {
      I: {
        textEn:
          'Shift the student’s focus from speed to accuracy and depth, building careful self-monitoring habits without dampening enthusiasm.',
        textVi:
          'Chuyển trọng tâm của học sinh từ tốc độ sang độ chính xác và chiều sâu, rèn thói quen tự kiểm tra mà không làm mất sự hăng hái.',
        mismatchNoteVi:
          'Mục tiêu chuyển từ chạy tốc độ sang chú trọng độ chính xác thuộc về tình huống học sinh làm ẩu để khoe xong sớm (Câu 3).',
      },
      II: {
        textEn:
          'Encourage fierce competition over who finishes earliest so slower students feel pressured to speed up.',
        textVi:
          'Khuyến khích cạnh tranh gay gắt xem ai xong nhanh nhất để tạo áp lực cho các bạn làm chậm.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Tạo áp lực tốc độ mù quáng làm giảm chất lượng tư duy và gây lo âu cho người học chậm hơn.',
      },
      III: {
        textEn:
          'Restore the student’s self-efficacy after a setback, show that mistakes are fixable, and rebuild motivation to re-engage.',
        textVi:
          'Khôi phục niềm tin vào năng lực bản thân sau vấp ngã, cho thấy lỗi sai hoàn toàn sửa được và khơi lại động lực tham gia học.',
        mismatchNoteVi:
          'Mục tiêu khôi phục niềm tin sau vấp ngã thuộc về tình huống học sinh thu mình, mất tự tin vì điểm kiểm tra thấp (Câu 1).',
      },
      IV: {
        textEn:
          'Keep instructional pacing on track respectfully without shutting down curiosity, while preventing stalling tactics.',
        textVi:
          'Giữ đúng nhịp độ bài giảng một cách tôn trọng mà không dập tắt sự tò mò, đồng thời ngăn việc câu giờ làm chệch hướng.',
        mismatchNoteVi:
          'Mục tiêu giữ nhịp giảng dạy và xử lý khéo câu hỏi câu giờ thuộc về tình huống học sinh liên tục hỏi lạc đề (Câu 5).',
      },
      V: {
        textEn:
          'Support smooth social transitions, broaden peer collaboration skills, and build a cohesive, inclusive classroom community.',
        textVi:
          'Hỗ trợ bước chuyển đổi nhóm êm ái, mở rộng kỹ năng hợp tác với nhiều bạn và xây dựng tập thể lớp gắn kết.',
        mismatchNoteVi:
          'Mục tiêu hỗ trợ chuyển nhóm và xây dựng tập thể gắn kết thuộc về tình huống học sinh từ chối đổi nhóm (Câu 4).',
      },
      VI: {
        textEn:
          'Reduce public speaking anxiety for a quiet writer by letting them rehearse ideas with one partner first.',
        textVi:
          'Giảm lo âu nói trước đám đông cho học sinh viết tốt bằng cách cho trao đổi cặp trước.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Thuộc về tình huống học sinh nhút nhát sợ phát biểu, không nằm trong Đề 4.',
      },
      VII: {
        textEn:
          'Ensure every student hears multi-step directions clearly the first time and keep transitions calm and focused.',
        textVi:
          'Đảm bảo mọi học sinh nghe rõ hướng dẫn nhiều bước ngay từ đầu và giữ cho khâu chuyển hoạt động diễn ra tập trung.',
        mismatchNoteVi:
          'Mục tiêu đảm bảo cả lớp nắm rõ hướng dẫn nhiều bước thuộc về tình huống thì thầm, chuyền giấy lúc giáo viên giao việc (Câu 2).',
      },
    },
    questions: [
      {
        number: 1,
        promptEn:
          'After receiving a low quiz score, a usually capable student shuts down completely, avoids participating, and whispers that they are “just bad at English.”',
        promptVi:
          'Sau khi nhận điểm kiểm tra thấp, một học sinh vốn có năng lực bỗng thu mình hoàn toàn, không tham gia nữa và lẩm bẩm rằng mình “chỉ là người dốt tiếng Anh”.',
        correctAction: 'E',
        correctGoal: 'III',
        contextAnalysisVi:
          'Một điểm số thấp bất ngờ khiến học sinh rơi vào tư duy cố định (fixed mindset), gán nhãn bản thân kém cỏi thay vì nhìn thấy lỗi kỹ thuật cụ thể.',
        pedagogicalBehaviorVi:
          'Trao đổi riêng sau giờ để tách con người khỏi điểm số, chỉ ra 1-2 lỗi cụ thể dễ khắc phục ngay và giao một mục tiêu nhỏ vừa tầm để em sớm lấy lại cảm giác làm chủ.',
        whyCorrectVi:
          'Action E tập trung rà soát lỗi sửa được và đặt micro-goal; Goal III mô tả chính xác việc khôi phục niềm tin tự chủ (self-efficacy).',
        notableVocab: [
          { word: 'self-efficacy', ipa: '/ˌself ˈefɪkəsi/', meaningVi: 'niềm tin vào khả năng làm được của bản thân' },
          { word: 'setback', ipa: '/ˈsetbæk/', meaningVi: 'bước lùi, trở ngại tạm thời' },
          { word: 'shut down', ipa: '/ʃʌt daʊn/', meaningVi: 'thu mình, đóng cửa cảm xúc' },
        ],
        notableGrammar: [
          {
            structure: 'pinpoint + N + and set + N',
            usageVi: 'Chuỗi động từ hành động cụ thể giúp biến cảm xúc mơ hồ thành bước sửa sai rõ ràng.',
          },
        ],
      },
      {
        number: 2,
        promptEn:
          'While you are explaining multi-step group task instructions, two students in the middle row keep whispering and passing notes, causing nearby peers to miss the directions.',
        promptVi:
          'Trong lúc bạn đang giải thích hướng dẫn nhiều bước cho bài tập nhóm, hai học sinh ở dãy giữa liên tục thì thầm và chuyền giấy khiến các bạn xung quanh nghe sót.',
        correctAction: 'B',
        correctGoal: 'VII',
        contextAnalysisVi:
          'Giáo viên nói át tiếng ồn sẽ chỉ làm cả lớp mất tập trung thêm và khiến nhiều học sinh không hiểu việc khi vào hoạt động nhóm.',
        pedagogicalBehaviorVi:
          'Dùng kỹ thuật dừng chiến lược (tactical pause), chờ ánh nhìn tập trung trước khi nói tiếp và kiểm tra hiểu bài qua việc mời một em nhắc lại các bước.',
        whyCorrectVi:
          'Action B giúp lấy lại chú ý nhanh không quát mắng và đảm bảo thông tin được truyền đạt trọn vẹn; Goal VII khớp đúng mục tiêu nghe rõ hướng dẫn ngay lần đầu.',
        notableVocab: [
          { word: 'multi-step directions', ipa: '/ˌmʌlti step dəˈrekʃnz/', meaningVi: 'hướng dẫn gồm nhiều bước' },
          { word: 'restate', ipa: '/ˌriːˈsteɪt/', meaningVi: 'diễn đạt lại, nhắc lại bằng lời mình' },
          { word: 'persist', ipa: '/pəˈsɪst/', meaningVi: 'tiếp diễn, kéo dài dai dẳng' },
        ],
        notableGrammar: [
          {
            structure: 'wait for X before + V-ing',
            usageVi: 'Diễn tả kỷ luật bình tĩnh trước khi tiếp tục giảng.',
          },
        ],
      },
      {
        number: 3,
        promptEn:
          'One student rushes through every worksheet in two minutes to brag about finishing first, but their work is full of careless errors and skipped instructions.',
        promptVi:
          'Một học sinh làm vội mọi phiếu bài tập chỉ trong 2 phút để khoe mình xong đầu tiên, nhưng bài đầy lỗi cẩu thả và bỏ sót yêu cầu.',
        correctAction: 'G',
        correctGoal: 'I',
        contextAnalysisVi:
          'Học sinh đang gắn giá trị bản thân với tốc độ (“xong nhanh = giỏi”) thay vì chất lượng và chiều sâu tư duy.',
        pedagogicalBehaviorVi:
          'Không chê bai nặng lời làm mất hứng thú; đưa công cụ tự kiểm tra (checklist) bắt buộc trước khi nộp và thưởng bằng nhiệm vụ mở rộng kích thích tư duy khi làm cẩn thận.',
        whyCorrectVi:
          'Action G dùng checklist tự soát lỗi + bài mở rộng chất lượng; Goal I định hướng lại thước đo thành công từ tốc độ sang độ chính xác.',
        notableVocab: [
          { word: 'careless errors', ipa: '/ˈkeələs ˈerəz/', meaningVi: 'lỗi sai do bất cẩn, vội vàng' },
          { word: 'self-monitoring', ipa: '/ˌself ˈmɒnɪtərɪŋ/', meaningVi: 'khả năng tự kiểm soát chất lượng' },
          { word: 'extension prompt', ipa: '/ɪkˈstenʃn prɒmpt/', meaningVi: 'bài tập mở rộng nâng cao' },
        ],
        notableGrammar: [
          {
            structure: 'shift focus from A to B',
            usageVi: 'Cấu trúc chỉ sự chuyển đổi tư duy hoặc mục tiêu sư phạm.',
          },
        ],
      },
      {
        number: 4,
        promptEn:
          'When you rotate seating for a collaborative activity, a student protests loudly and refuses to work unless they stay in a group with their two best friends.',
        promptVi:
          'Khi bạn xoay vòng nhóm cho hoạt động hợp tác, một học sinh phản đối to và từ chối làm việc trừ khi được ở chung nhóm với hai người bạn thân.',
        correctAction: 'A',
        correctGoal: 'V',
        contextAnalysisVi:
          'Sự phản kháng thường đến từ nỗi ngại ngùng hoặc cảm giác thiếu an toàn khi tách khỏi vùng quen thuộc, chứ không hẳn là chống đối quyền lực giáo viên.',
        pedagogicalBehaviorVi:
          'Giữ vững nguyên tắc đổi nhóm nhưng làm mềm quá trình chuyển đổi (giải thích lý do phát triển kỹ năng, ghép kèm ít nhất một bạn thân thiện và hỏi thăm riêng).',
        whyCorrectVi:
          'Action A vừa giữ nguyên mục tiêu sư phạm vừa hỗ trợ tâm lý chuyển tiếp; Goal V gắn kết kỹ năng hợp tác đa dạng với cộng đồng lớp học hòa nhập.',
        notableVocab: [
          { word: 'reluctant', ipa: '/rɪˈlʌktənt/', meaningVi: 'miễn cưỡng, ngần ngại' },
          { word: 'transition', ipa: '/trænˈzɪʃn/', meaningVi: 'bước chuyển tiếp' },
          { word: 'cohesive', ipa: '/kəʊˈhiːsɪv/', meaningVi: 'gắn kết, đoàn kết' },
        ],
        notableGrammar: [
          {
            structure: 'refuse to V unless + clause',
            usageVi: 'Mô tả điều kiện cứng nhắc mà học sinh đặt ra khi phản ứng.',
          },
        ],
      },
      {
        number: 5,
        promptEn:
          'Whenever the class starts a difficult grammar task, a student raises their hand to ask unrelated stories or off-topic questions to stall the lesson.',
        promptVi:
          'Mỗi khi cả lớp bắt đầu phần ngữ pháp khó, một học sinh lại giơ tay kể chuyện ngoài lề hoặc hỏi câu lạc đề để câu giờ.',
        correctAction: 'D',
        correctGoal: 'IV',
        contextAnalysisVi:
          'Hành vi hỏi lạc đề thường là chiến thuật né tránh (avoidance strategy) khi học sinh thấy nhiệm vụ sắp tới khó hoặc nhàm chán.',
        pedagogicalBehaviorVi:
          'Nếu gạt phắt thô bạo sẽ làm học sinh ngại hỏi những câu thật; cần ghi nhận lịch sự qua bảng “Question Parking Lot” để trả lời sau giờ và kéo ngay lớp về mạch bài.',
        whyCorrectVi:
          'Action D áp dụng kỹ thuật “Parking Lot” giữ sự tôn trọng nhưng cắt đứt cơ chế câu giờ; Goal IV cân bằng giữa giữ nhịp giảng dạy và bảo vệ sự tò mò.',
        notableVocab: [
          { word: 'off-topic', ipa: '/ˌɒf ˈtɒpɪk/', meaningVi: 'lạc đề, ngoài chủ đề' },
          { word: 'stalling tactic', ipa: '/ˈstɔːlɪŋ ˈtæktɪk/', meaningVi: 'chiến thuật câu giờ, trì hoãn' },
          { word: 'pacing', ipa: '/ˈpeɪsɪŋ/', meaningVi: 'nhịp độ, tốc độ bài giảng' },
        ],
        notableGrammar: [
          {
            structure: 'without + V-ing + while + V-ing',
            usageVi: 'Diễn tả hai mục tiêu song song: giữ nhịp bài mà không dập tắt tinh thần đặt câu hỏi.',
          },
        ],
      },
    ],
  },
  {
    id: 'match-set-5',
    titleVi: 'Đề 5: An toàn, Liêm chính & Môi trường Ngoại ngữ (Đề Sinh Mới)',
    badgeVi: 'Đề Sinh Mới',
    sourceType: 'generated',
    descriptionVi:
      '5 tình huống mới toàn diện: ăn uống gần thiết bị phòng máy/lab, chép bài tập ở hành lang, tranh cãi sơ đồ chỗ ngồi mới, từ chối nói tiếng Anh khi làm cặp, và dùng đồng hồ thông minh/tai nghe ẩn.',
    actions: {
      A: {
        textEn:
          'Ask both students calmly to put the worksheets away, hold a brief private check-in after class about why they felt rushed or stuck, and require an original make-up check before the next lesson.',
        textVi:
          'Nhẹ nhàng yêu cầu hai em cất bài đang chép, trao đổi riêng ngắn sau giờ tìm hiểu lý do bị gấp hoặc bí bài, và yêu cầu hoàn thành bài tự làm thay thế trước buổi sau.',
        mismatchNoteVi:
          'Hành động yêu cầu dừng chép bài và gặp riêng yêu cầu làm lại bài tự lập thuộc về tình huống chép BTVN ở hành lang trước giờ (Câu 2).',
      },
      B: {
        textEn:
          'Rip up both students’ homework notebooks in the hallway and announce their names over the classroom microphone as cheaters.',
        textVi:
          'Xé vở bài tập của cả hai học sinh ngay ngoài hành lang và đọc tên các em là kẻ gian lận qua loa lớp học.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Hành vi phá hủy đồ dùng và sỉ nhục công khai vi phạm nghiêm trọng đạo đức nhà giáo.',
      },
      C: {
        textEn:
          'Walk over discreetly to ask the student to remove earbuds and switch the smartwatch to silent/do-not-disturb, then talk privately after class about how split attention harms listening focus.',
        textVi:
          'Lại gần nhắc kín đáo để em tháo tai nghe và bật chế độ im lặng trên đồng hồ thông minh, rồi trao đổi riêng sau giờ về tác hại của việc phân tán chú ý khi nghe.',
        mismatchNoteVi:
          'Hành động nhắc kín đáo tháo tai nghe, tắt thông báo đồng hồ và gặp riêng sau giờ thuộc về tình huống mất tập trung vì smartwatch/earbuds (Câu 5).',
      },
      D: {
        textEn:
          'Explain the learning purpose behind the new seating arrangement calmly, invite students to try it for one week as a trial, and offer a private feedback check-in afterward.',
        textVi:
          'Giải thích điềm tĩnh lý do học tập của sơ đồ chỗ ngồi mới, mời các em thử nghiệm trong một tuần và hẹn kênh phản hồi riêng sau thời gian thử.',
        mismatchNoteVi:
          'Hành động giải thích lý do sơ đồ chỗ ngồi và đề xuất thử nghiệm 1 tuần thuộc về tình huống tranh cãi, từ chối đổi chỗ ngồi (Câu 3).',
      },
      E: {
        textEn:
          'Hand out an anonymous exit ticket at the end of class to find out which part of your new lecture style felt boring.',
        textVi:
          'Phát phiếu phản hồi ẩn danh cuối giờ để tìm hiểu phần nào trong phong cách giảng dạy mới khiến lớp thấy chán.',
        mismatchNoteVi:
          'Phương án nhiễu (không sử dụng): Dùng để lấy phản hồi về phương pháp giảng dạy mới, không giải quyết các tình huống trong Đề 5.',
      },
      F: {
        textEn:
          'Stop the unsafe behavior immediately with a calm, clear reminder about equipment and hygiene rules, have the student store food and drinks safely outside the workspace, and reinforce the lab agreement for everyone.',
        textVi:
          'Dừng ngay hành vi mất an toàn bằng lời nhắc bình tĩnh, rõ ràng về nội quy thiết bị và vệ sinh, yêu cầu cất đồ ăn uống ra khỏi khu thực hành và nhắc lại cam kết phòng máy cho cả lớp.',
        mismatchNoteVi:
          'Hành động dừng ngay vì an toàn thiết bị và nhắc cam kết chung thuộc về tình huống ăn uống cạnh máy tính/thiết bị thí nghiệm (Câu 1).',
      },
      G: {
        textEn:
          'Validate privately that speaking English feels tiring or awkward, give useful bilingual sentence frames on the board, and launch a supportive “English-only 5-minute challenge” with partner encouragement.',
        textVi:
          'Thấu cảm riêng rằng nói tiếng Anh có thể gây mệt hoặc ngại, cung cấp khung câu gợi ý trên bảng và phát động “thử thách 5 phút chỉ dùng tiếng Anh” đầy khích lệ.',
        mismatchNoteVi:
          'Hành động cung cấp khung câu gợi ý và chia nhỏ thử thách 5 phút thuộc về tình huống học sinh từ chối nói tiếng Anh trong giờ cặp đôi (Câu 4).',
      },
    },
    goals: {
      I: {
        textEn:
          'Eliminate digital distractions smoothly without breaking listening flow, and help the student build self-regulation habits around wearable tech.',
        textVi:
          'Loại bỏ xao nhãng công nghệ êm ái mà không ngắt mạch bài nghe, đồng thời rèn thói quen tự kiểm soát thiết bị đeo thông minh.',
        mismatchNoteVi:
          'Mục tiêu cắt xao nhãng công nghệ êm ái và rèn tự kiểm soát thiết bị thuộc về tình huống dùng đồng hồ thông minh/tai nghe (Câu 5).',
      },
      II: {
        textEn:
          'Protect lab equipment and student safety immediately while establishing consistent shared responsibility for workspace care.',
        textVi:
          'Bảo vệ ngay thiết bị phòng thực hành và an toàn học sinh, đồng thời thiết lập ý thức trách nhiệm chung giữ gìn không gian học.',
        mismatchNoteVi:
          'Mục tiêu bảo vệ an toàn thiết bị và ý thức không gian chung thuộc về tình huống ăn uống gần thiết bị phòng máy/lab (Câu 1).',
      },
      III: {
        textEn:
          'Defuse resistance by giving students a clear rationale and fair trial window, promoting adaptability and mutual respect.',
        textVi:
          'Hóa giải sự phản kháng bằng lý do rõ ràng và khoảng thời gian thử nghiệm công bằng, thúc đẩy khả năng thích nghi và tôn trọng.',
        mismatchNoteVi:
          'Mục tiêu hóa giải phản kháng bằng thử nghiệm 1 tuần thuộc về tình huống tranh cãi sơ đồ chỗ ngồi mới (Câu 3).',
      },
      IV: {
        textEn:
          'Punish any student caught speaking their native language with an automatic zero for daily participation.',
        textVi:
          'Chấm ngay điểm 0 chuyên cần cho bất kỳ học sinh nào lỡ nói tiếng mẹ đẻ trong tiết học.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Trừng phạt cứng nhắc khiến học sinh sợ mắc lỗi và càng thu mình trong giờ thực hành nói.',
      },
      V: {
        textEn:
          'Lower the language barrier with scaffolding tools and gradually build confidence and fluency in target-language pair work.',
        textVi:
          'Hạ thấp rào cản ngôn ngữ bằng công cụ hỗ trợ (scaffolding) và xây dựng dần sự tự tin, trôi chảy khi giao tiếp bằng tiếng Anh.',
        mismatchNoteVi:
          'Mục tiêu hạ rào cản ngôn ngữ bằng khung hỗ trợ thuộc về tình huống từ chối nói tiếng Anh trong hoạt động cặp đôi (Câu 4).',
      },
      VI: {
        textEn:
          'Uphold homework integrity calmly, diagnose barriers like time management or confusion, and guide students toward authentic independent practice.',
        textVi:
          'Giữ vững sự trung thực khi làm bài tập một cách điềm tĩnh, phát hiện trở ngại (quản lý thời gian hoặc bí bài) và hướng dẫn tự làm thực chất.',
        mismatchNoteVi:
          'Mục tiêu giữ trung thực BTVN và tìm rào cản phía sau thuộc về tình huống chép bài ở hành lang trước giờ (Câu 2).',
      },
      VII: {
        textEn:
          'Help a struggling student overcome math frustration by solving only the first question together.',
        textVi:
          'Giúp học sinh yếu vượt qua cảm giác chán nản bằng cách cùng giải câu đầu tiên.',
        mismatchNoteVi:
          'Mục tiêu nhiễu (không sử dụng): Thuộc về tình huống học sinh gục đầu bỏ cuộc trước bài tập khó, không xuất hiện trong Đề 5.',
      },
    },
    questions: [
      {
        number: 1,
        promptEn:
          'In the computer lab, you see a student drinking an open cup of bubble tea and eating snacks right next to the keyboards despite posted safety rules.',
        promptVi:
          'Trong phòng máy tính, bạn thấy một học sinh để ly trà sữa mở nắp và ăn đồ ăn vặt ngay cạnh bàn phím dù đã có nội quy an toàn dán trên tường.',
        correctAction: 'F',
        correctGoal: 'II',
        contextAnalysisVi:
          'Tình huống liên quan trực tiếp đến an toàn điện, vệ sinh và bảo vệ tài sản chung nên cần can thiệp tức thời, không thể trì hoãn đến cuối giờ mới nhắc.',
        pedagogicalBehaviorVi:
          'Can thiệp ngay lập tức với giọng điệu dứt khoát nhưng bình tĩnh (tập trung vào quy tắc an toàn chứ không mắng mỏ cá nhân), rồi củng cố cam kết chung cho cả lớp.',
        whyCorrectVi:
          'Action F xử lý dứt điểm tại chỗ để bảo vệ thiết bị đồng thời nhắc chuẩn mực chung; Goal II gắn kết bảo vệ an toàn tức thì với trách nhiệm tập thể.',
        notableVocab: [
          { word: 'workspace', ipa: '/ˈwɜːkspeɪs/', meaningVi: 'không gian làm việc / học tập' },
          { word: 'hygiene', ipa: '/ˈhaɪdʒiːn/', meaningVi: 'vệ sinh' },
          { word: 'shared responsibility', ipa: '/ʃeəd rɪˌspɒnsəˈbɪləti/', meaningVi: 'trách nhiệm chung' },
        ],
        notableGrammar: [
          {
            structure: 'despite + noun phrase',
            usageVi: 'Nhấn mạnh hành vi xảy ra bất chấp quy định đã niêm yết ("despite posted safety rules").',
          },
        ],
      },
      {
        number: 2,
        promptEn:
          'Right before the bell rings, you catch two students hastily copying each other’s homework worksheets in the hallway.',
        promptVi:
          'Ngay trước khi chuông reo vào lớp, bạn bắt gặp hai học sinh đang vội vàng chép bài tập về nhà của nhau ở ngoài hành lang.',
        correctAction: 'A',
        correctGoal: 'VI',
        contextAnalysisVi:
          'Việc chép bài gấp gáp trước giờ vào lớp thường do quản lý thời gian kém, sợ bị phạt thiếu bài hoặc không hiểu bài hôm trước; làm ầm ĩ ngoài hành lang sẽ gây mất trật tự trước tiết học.',
        pedagogicalBehaviorVi:
          'Bình tĩnh dừng việc chép lại, tránh quát tháo ở hành lang, sau giờ hỏi rõ nguyên nhân và cho cơ hội làm lại bài tự lập để đảm bảo giá trị học tập thực chất.',
        whyCorrectVi:
          'Action A xử lý điềm tĩnh, tìm nguyên nhân và buộc học sinh tự hoàn thành bản làm thật; Goal VI khớp đúng việc giữ liêm chính và hướng tới thực học.',
        notableVocab: [
          { word: 'hastily', ipa: '/ˈheɪstɪli/', meaningVi: 'một cách vội vã, hấp tấp' },
          { word: 'authentic', ipa: '/ɔːˈθentɪk/', meaningVi: 'thực chất, tự làm thật' },
          { word: 'diagnose', ipa: '/ˈdaɪəɡnəʊz/', meaningVi: 'chẩn đoán, xác định nguyên nhân' },
        ],
        notableGrammar: [
          {
            structure: 'catch + O + V-ing',
            usageVi: 'Diễn đạt hành động bắt gặp ai đang làm gì ngay tại thời điểm đó.',
          },
        ],
      },
      {
        number: 3,
        promptEn:
          'When you introduce a new seating chart for the month, several students complain loudly and argue about refusing to move from their old seats.',
        promptVi:
          'Khi bạn công bố sơ đồ chỗ ngồi mới cho tháng này, một vài học sinh phàn nàn lớn tiếng và tranh cãi đòi không chuyển khỏi chỗ cũ.',
        correctAction: 'D',
        correctGoal: 'III',
        contextAnalysisVi:
          'Học sinh thường cảm thấy mất quyền kiểm soát khi bị thay đổi môi trường quen thuộc đột ngột; nếu giáo viên áp đặt mệnh lệnh cứng (“Tôi là thầy nên phải nghe”) dễ kích thích chống đối.',
        pedagogicalBehaviorVi:
          'Giải thích mục đích sư phạm phía sau (nhìn bảng rõ hơn, luyện giao tiếp với nhiều bạn) và đề xuất khung thử nghiệm có thời hạn (1 tuần) kèm cơ hội góp ý riêng.',
        whyCorrectVi:
          'Action D tạo cảm giác công bằng và tôn trọng tiếng nói học sinh thông qua thử nghiệm 1 tuần; Goal III mô tả đúng cách hóa giải kháng cự bằng lý lẽ và thử nghiệm.',
        notableVocab: [
          { word: 'seating chart', ipa: '/ˈsiːtɪŋ tʃɑːt/', meaningVi: 'sơ đồ chỗ ngồi' },
          { word: 'rationale', ipa: '/ˌræʃəˈnɑːl/', meaningVi: 'lý do, cơ sở hợp lý' },
          { word: 'adaptability', ipa: '/əˌdæptəˈbɪləti/', meaningVi: 'khả năng thích nghi' },
        ],
        notableGrammar: [
          {
            structure: 'invite + O + to try X for + duration',
            usageVi: 'Cụm đề xuất thử nghiệm mềm dẻo giúp giảm tâm lý chống đối.',
          },
        ],
      },
      {
        number: 4,
        promptEn:
          'During pair-work speaking tasks, one student refuses to use English and immediately switches to Vietnamese because they feel embarrassed about making mistakes.',
        promptVi:
          'Trong hoạt động luyện nói theo cặp, một học sinh từ chối dùng tiếng Anh và chuyển ngay sang nói tiếng Việt vì ngại mắc lỗi.',
        correctAction: 'G',
        correctGoal: 'V',
        contextAnalysisVi:
          'Học sinh không lười biếng mà thiếu vốn từ/mẫu câu tức thì và sợ bị bạn đánh giá khi nói sai.',
        pedagogicalBehaviorVi:
          'Thay vì phạt ngay khi nghe tiếng Việt, cần cung cấp giàn giáo ngôn ngữ (sentence frames) và đặt thử thách ngắn vừa sức (5 phút) để học sinh trải nghiệm nói thành công.',
        whyCorrectVi:
          'Action G kết hợp hỗ trợ cảm xúc + khung câu mẫu + thử thách ngắn; Goal V thể hiện rõ chiến lược hạ rào cản ngôn ngữ bằng scaffolding.',
        notableVocab: [
          { word: 'scaffolding', ipa: '/ˈskæfəʊldɪŋ/', meaningVi: 'giàn giáo hỗ trợ sư phạm từng bước' },
          { word: 'sentence frame', ipa: '/ˈsentəns freɪm/', meaningVi: 'khung mẫu câu gợi ý' },
          { word: 'fluency', ipa: '/ˈfluːənsi/', meaningVi: 'sự trôi chảy khi nói' },
        ],
        notableGrammar: [
          {
            structure: 'switch to + N because + clause',
            usageVi: 'Giải thích nguyên nhân tâm lý đằng sau hành vi chuyển ngữ.',
          },
        ],
      },
      {
        number: 5,
        promptEn:
          'During a listening exercise, you notice a student hiding wireless earbuds under their hair and repeatedly glancing at incoming messages on a smartwatch.',
        promptVi:
          'Trong bài tập nghe, bạn phát hiện một học sinh giấu tai nghe không dây dưới tóc và liên tục liếc tin nhắn đến trên đồng hồ thông minh.',
        correctAction: 'C',
        correctGoal: 'I',
        contextAnalysisVi:
          'Thiết bị đeo thông minh nhỏ gọn dễ che giấu và gây phân mảnh sự chú ý liên tục trong hoạt động đòi hỏi tập trung cao như kỹ năng Nghe.',
        pedagogicalBehaviorVi:
          'Dùng can thiệp kín đáo không cắt ngang băng nghe của cả lớp, yêu cầu tắt thông báo/tháo tai nghe ngay tại bàn rồi trao đổi riêng sau giờ để xây thói quen tự điều chỉnh.',
        whyCorrectVi:
          'Action C bảo toàn nhịp bài nghe cho tập thể và giải quyết thói quen công nghệ ở mức cá nhân; Goal I nêu trúng đích kiểm soát xao nhãng và rèn tự quản.',
        notableVocab: [
          { word: 'split attention', ipa: '/splɪt əˈtenʃn/', meaningVi: 'sự phân tán chú ý đa nhiệm' },
          { word: 'self-regulation', ipa: '/ˌself reɡjuˈleɪʃn/', meaningVi: 'khả năng tự điều chỉnh hành vi' },
          { word: 'wearable tech', ipa: '/ˈweərəbl tek/', meaningVi: 'thiết bị công nghệ đeo tay' },
        ],
        notableGrammar: [
          {
            structure: 'without + V-ing',
            usageVi: 'Nhấn mạnh yêu cầu xử lý khéo léo để không phá vỡ mạch nghe chung của cả lớp.',
          },
        ],
      },
    ],
  },
  ...MATCH_SITUATION_SETS_EXTRA_1,
  ...MATCH_SITUATION_SETS_EXTRA_2,
];
