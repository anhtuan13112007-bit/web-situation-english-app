import { McqType1Item, McqType2Item, McqType3Item } from '../types';

export const MCQ_TYPE1_ITEMS: McqType1Item[] = [
  {
    id: 'mcq-t1-01',
    code: 'T1-01',
    topic: 'Disruption',
    promptEn:
      'During a class Q&A session, one student repeatedly makes loud sarcastic jokes whenever classmates try to answer, making peers hesitate to speak.',
    promptVi:
      'Trong giờ hỏi đáp cả lớp, một học sinh liên tục buông lời đùa mỉa mai lớn tiếng mỗi khi các bạn khác cố gắng trả lời, khiến cả lớp ngại phát biểu.',
    action:
      'Make brief eye contact, pause the Q&A calmly, and speak to the student quietly near their desk while the class jots down a quick reflection.',
    saying:
      '"Stop acting like a class clown! Nobody thinks you are funny, and you are ruining the lesson for everyone."',
    goal:
      'To protect a psychologically safe classroom environment while redirecting the student toward respectful participation.',
    flawedPart: 'S',
    flawReasonVi:
      'Phần Saying dùng lời lẽ công kích cá nhân ("class clown"), miệt thị ("nobody thinks you are funny") và trách móc công khai, dễ khiến học sinh phòng thủ hoặc mất thể diện trước lớp.',
    modelCorrectedEn:
      '"I appreciate your energy, Minh, but sarcastic comments make your classmates hesitant to share. Please hold your jokes until break time and give your peers space to answer."',
    modelExplanationVi:
      'Lời nói mẫu giữ thái độ bình tĩnh, tôn trọng nhân phẩm học sinh, nêu rõ tác động của hành vi lên bạn học và đưa ra ranh giới hành vi cụ thể.',
    notableVocab: [
      { word: 'sarcastic', ipa: '/sɑːˈkæstɪk/', meaningVi: 'mỉa mai, châm biếm' },
      { word: 'hesitant', ipa: '/ˈhezɪtənt/', meaningVi: 'do dự, ngại ngùng' },
      { word: 'psychologically safe', ipa: '/ˌsaɪkəˈlɒdʒɪkli seɪf/', meaningVi: 'an toàn về mặt tâm lý' },
    ],
    notableGrammar: [
      {
        structure: 'make + O + adj (make classmates hesitant to share)',
        usageVi: 'Diễn tả hành vi gây tác động tâm lý lên người khác một cách khách quan, tránh đổ lỗi cảm tính.',
      },
      {
        structure: 'Please + V-inf + until... and + V-inf...',
        usageVi: 'Đưa ra yêu cầu lịch sự nhưng dứt khoát kèm thời điểm phù hợp để học sinh điều chỉnh hành vi.',
      },
    ],
  },
  {
    id: 'mcq-t1-02',
    code: 'T1-02',
    topic: 'Homework',
    promptEn:
      'While grading paragraph-writing homework, you notice a student submitted text with unnatural phrasing clearly copied verbatim from an online AI generator.',
    promptVi:
      'Khi chấm bài tập viết đoạn văn về nhà, bạn nhận thấy một học sinh nộp bài có văn phong gượng gạo, sao chép nguyên văn từ công cụ AI trực tuyến.',
    action:
      'Hold the student’s paper up in front of the whole class, announce that they cheated with AI, and immediately write a permanent zero on the board.',
    saying:
      '"I noticed this paragraph sounds very different from your usual writing. Could you stay for two minutes after class so we can walk through your ideas together?"',
    goal:
      'To uphold academic integrity while guiding the student to develop authentic independent writing skills.',
    flawedPart: 'A',
    flawReasonVi:
      'Phần Action bêu tên và làm nhục học sinh trước cả lớp, đồng thời quy kết vội vàng bằng điểm 0 công khai trước khi đối thoại riêng để xác minh và giáo dục.',
    modelCorrectedEn:
      'Collect all assignments calmly, note the suspected section privately, and invite the student for a brief one-on-one conference after class to check their understanding.',
    modelExplanationVi:
      'Action mẫu xử lý kín đáo, tôn trọng danh dự học sinh và mở cơ hội kiểm chứng mức độ hiểu bài thực chất qua trao đổi riêng.',
    notableVocab: [
      { word: 'verbatim', ipa: '/vɜːˈbeɪtɪm/', meaningVi: 'nguyên văn, từng chữ một' },
      { word: 'academic integrity', ipa: '/ˌækəˈdemɪk ɪnˈteɡrəti/', meaningVi: 'liêm chính học thuật' },
      { word: 'one-on-one conference', ipa: '/ˌwʌn ɒn ˈwʌn ˈkɒnfərəns/', meaningVi: 'buổi trao đổi riêng 1-1' },
    ],
    notableGrammar: [
      {
        structure: 'Could you stay... so we can + V-inf?',
        usageVi: 'Cấu trúc đề nghị nhẹ nhàng nhằm mời học sinh trao đổi riêng mang tính hợp tác.',
      },
    ],
  },
  {
    id: 'mcq-t1-03',
    code: 'T1-03',
    topic: 'Tardiness',
    promptEn:
      'Two students arrive ten minutes late, laughing loudly in the doorway while the rest of the class is focused on an audio listening track.',
    promptVi:
      'Hai học sinh đi muộn mười phút, cười nói ồn ào ngay cửa lớp trong khi cả lớp đang tập trung làm bài nghe.',
    action:
      'Signal them quietly with a hand gesture to take seats near the entrance without interrupting the audio, then follow up briefly after the listening task.',
    saying:
      '"Please step inside quietly and take the two front seats for now. We will catch up quickly once this audio finishes."',
    goal:
      'To punish the two students with strict after-school detention so they feel embarrassed enough never to arrive late again.',
    flawedPart: 'G',
    flawReasonVi:
      'Phần Goal mang tính trừng phạt và gây xấu hổ ("punish", "feel embarrassed"), trái với nguyên tắc kỷ luật tích cực vốn hướng tới bảo vệ mạch học tập và xây dựng thói quen đúng giờ.',
    modelCorrectedEn:
      'To minimize disruption to the listening activity while helping the two students develop punctuality and respect for shared learning time.',
    modelExplanationVi:
      'Goal mẫu tập trung vào hai mục tiêu sư phạm tích cực: giảm thiểu gián đoạn cho cả lớp và rèn ý thức đúng giờ cho học sinh.',
    notableVocab: [
      { word: 'punctuality', ipa: '/ˌpʌŋktʃuˈæləti/', meaningVi: 'tính đúng giờ' },
      { word: 'disruption', ipa: '/dɪsˈrʌpʃn/', meaningVi: 'sự gián đoạn' },
      { word: 'follow up', ipa: '/ˈfɒləʊ ʌp/', meaningVi: 'theo dõi, trao đổi tiếp sau đó' },
    ],
    notableGrammar: [
      {
        structure: 'To + V-inf + while + V-ing...',
        usageVi: 'Mẫu câu chuẩn viết Goal trong mô hình Action–Saying–Goal khi kết hợp hai mục đích song song.',
      },
    ],
  },
  {
    id: 'mcq-t1-04',
    code: 'T1-04',
    topic: 'Disengagement',
    promptEn:
      'A fast-finishing student completes a worksheet ten minutes early, then starts poking nearby classmates and distracting them from finishing.',
    promptVi:
      'Một học sinh làm xong phiếu bài tập sớm hơn mười phút rồi bắt đầu chọc ghẹo các bạn ngồi cạnh, làm các bạn mất tập trung.',
    action:
      'Walk over quietly, acknowledge their fast work, and offer a choice of two challenging extension prompts on an index card.',
    saying:
      'Tell the student that they should stop bothering their friends immediately and sit silently doing nothing until the timer ends.',
    goal:
      'To channel the early finisher’s energy into meaningful extension learning while preserving focus for classmates who need more time.',
    flawedPart: 'S',
    flawReasonVi:
      'Phần Saying mắc hai lỗi: thứ nhất là viết ở dạng câu gián tiếp không có dấu ngoặc kép (sai chuẩn mục Saying), thứ hai là bắt học sinh ngồi không chờ đợi thay vì giao nhiệm vụ mở rộng phù hợp.',
    modelCorrectedEn:
      '"Great job finishing early, Lan! Since your classmates are still concentrating, please pick one of these two bonus challenges to try while we wait."',
    modelExplanationVi:
      'Saying mẫu dùng lời thoại trực tiếp trong ngoặc kép, ghi nhận nỗ lực của học sinh và định hướng sang hoạt động nâng cao.',
    notableVocab: [
      { word: 'extension prompt', ipa: '/ɪkˈstenʃn prɒmpt/', meaningVi: 'gợi ý bài tập mở rộng' },
      { word: 'channel energy', ipa: '/ˈtʃænl ˈenədʒi/', meaningVi: 'hướng năng lượng vào việc có ích' },
    ],
    notableGrammar: [
      {
        structure: 'Since + S + V (clause of reason), please + V-inf...',
        usageVi: 'Giải thích lý do rõ ràng trước khi đưa ra yêu cầu hợp tác giúp học sinh dễ tiếp nhận hơn.',
      },
    ],
  },
  {
    id: 'mcq-t1-05',
    code: 'T1-05',
    topic: 'Grade Dispute',
    promptEn:
      'After receiving a graded essay back, a student marches up to your desk mid-lesson and angrily accuses you of grading unfairly compared to a friend.',
    promptVi:
      'Sau khi nhận lại bài luận đã chấm, một học sinh bước lên bàn giáo viên ngay giữa tiết học và tức giận tố bạn chấm điểm thiếu công bằng so với bạn của em ấy.',
    action:
      'Argue loudly at the front of the room to defend your grading authority and immediately deduct two additional points for disrespectful attitude.',
    saying:
      '"I hear that you are upset about your score, and I am happy to compare your essay against the rubric with you right after the bell."',
    goal:
      'To de-escalate emotional tension in the classroom and ensure transparent, rubric-based feedback during a calm private review.',
    flawedPart: 'A',
    flawReasonVi:
      'Phần Action tranh cãi tay đôi trước lớp và trừ điểm trả đũa ("deduct two additional points for disrespectful attitude"), làm leo thang căng thẳng và mâu thuẫn với mục tiêu đánh giá minh bạch.',
    modelCorrectedEn:
      'Keep a calm, open posture, acknowledge the student’s concern in a low voice, and schedule a focused rubric review immediately after class while keeping the lesson moving.',
    modelExplanationVi:
      'Action mẫu giúp hạ nhiệt cảm xúc ngay lập tức, giữ nhịp tiết học chung và tạo kênh đối thoại công tâm sau giờ.',
    notableVocab: [
      { word: 'de-escalate', ipa: '/ˌdiːˈeskəleɪt/', meaningVi: 'hạ nhiệt, giảm căng thẳng' },
      { word: 'rubric-based', ipa: '/ˈruːbrɪk beɪst/', meaningVi: 'dựa trên bảng tiêu chí chấm điểm' },
      { word: 'transparent', ipa: '/trænsˈpærənt/', meaningVi: 'minh bạch, rõ ràng' },
    ],
    notableGrammar: [
      {
        structure: 'keep + N + V-ing (keep the lesson moving)',
        usageVi: 'Diễn tả việc duy trì tiến trình hoạt động lớp học không bị ngắt quãng.',
      },
    ],
  },
  {
    id: 'mcq-t1-06',
    code: 'T1-06',
    topic: 'Group Conflict',
    promptEn:
      'During a poster project, one confident student takes all the markers, rewrites teammates’ work, and refuses to let quieter group members contribute.',
    promptVi:
      'Trong dự án làm áp phích nhóm, một học sinh tự tin giữ hết bút màu, viết đè lên phần của bạn và không cho các thành viên ít nói tham gia.',
    action:
      'Visit the group’s table, calmly pause their work for a minute, and assign clear rotating roles (illustrator, writer, fact-checker, presenter) for each member.',
    saying:
      '"Strong leadership means making sure every voice is heard. Let’s divide these four roles clearly so everyone’s strengths appear on the poster."',
    goal:
      'To cancel all group projects for the rest of the semester so that assertive students can never dominate quieter peers again.',
    flawedPart: 'G',
    flawReasonVi:
      'Phần Goal đưa ra quyết định cực đoan là hủy bỏ hoàn toàn làm việc nhóm cả học kỳ, tước đi cơ hội rèn kỹ năng hợp tác thay vì dạy học sinh cách phân vai công bằng.',
    modelCorrectedEn:
      'To foster equitable teamwork where confident learners practice inclusive leadership and quieter students gain structured opportunities to contribute.',
    modelExplanationVi:
      'Goal mẫu hướng đến phát triển năng lực hợp tác công bằng cho cả học sinh nổi trội lẫn học sinh trầm tính.',
    notableVocab: [
      { word: 'equitable', ipa: '/ˈekwɪtəbl/', meaningVi: 'công bằng, hợp lý' },
      { word: 'inclusive leadership', ipa: '/ɪnˈkluːsɪv ˈliːdəʃɪp/', meaningVi: 'năng lực dẫn dắt bao trùm, tôn trọng mọi thành viên' },
    ],
    notableGrammar: [
      {
        structure: 'where + S + V (relative adverb modifying teamwork)',
        usageVi: 'Mở rộng mô tả môi trường hoặc kết quả hợp tác mong muốn trong câu Goal.',
      },
    ],
  },
  {
    id: 'mcq-t1-07',
    code: 'T1-07',
    topic: 'Cheating',
    promptEn:
      'Midway through a vocabulary quiz, you notice a student repeatedly peeking at tiny word lists taped inside their pencil case.',
    promptVi:
      'Giữa bài kiểm tra từ vựng, bạn phát hiện một học sinh liên tục liếc nhìn danh sách từ nhỏ dán bên trong hộp bút.',
    action:
      'Walk quietly down the aisle, gently close the pencil case with a subtle tap, and stay nearby for a moment without drawing other students’ eyes.',
    saying:
      '"Everyone look at Nam—he taped cheat sheets in his pencil case because he is too lazy to study like the rest of you!"',
    goal:
      'To stop the academic dishonesty discreetly during the quiz and follow up privately to understand any test anxiety or preparation gaps.',
    flawedPart: 'S',
    flawReasonVi:
      'Phần Saying bêu riếu công khai ("Everyone look at Nam"), gán nhãn tiêu cực ("too lazy") và đối lập hoàn toàn với Action kín đáo ở trên.',
    modelCorrectedEn:
      '"Please keep your pencil case closed on the corner of your desk, Nam. Let’s talk for a minute after the quiz."',
    modelExplanationVi:
      'Saying mẫu ngắn gọn, nói nhỏ đủ nghe, chấm dứt hành vi gian lận ngay lập tức mà vẫn giữ sự tôn nghiêm cho học sinh và sự tập trung cho cả lớp.',
    notableVocab: [
      { word: 'discreetly', ipa: '/dɪˈskriːtli/', meaningVi: 'kín đáo, tế nhị' },
      { word: 'test anxiety', ipa: '/test æŋˈzaɪəti/', meaningVi: 'lo âu thi cử' },
    ],
    notableGrammar: [
      {
        structure: 'keep + O + past participle (keep your pencil case closed)',
        usageVi: 'Yêu cầu giữ đồ vật ở một trạng thái cụ thể một cách lịch sự và rõ ràng.',
      },
    ],
  },
  {
    id: 'mcq-t1-08',
    code: 'T1-08',
    topic: 'Disruption',
    promptEn:
      'During silent independent reading, a restless student repeatedly drums a heavy pen on the wooden desk, breaking everyone’s concentration.',
    promptVi:
      'Trong giờ đọc thầm cá nhân, một học sinh bồn chồn liên tục gõ bút mạnh xuống bàn gỗ làm cả lớp mất tập trung.',
    action:
      'Grab the pen sharply out of the student’s hand, slam it on your desk, and order them to stand outside in the hallway for twenty minutes.',
    saying:
      '"I notice your hands are restless. Let’s place the pen inside your notebook for now, or you can use this soft bookmark while you read."',
    goal:
      'To restore a quiet reading atmosphere while supporting the student with a non-disruptive way to stay focused.',
    flawedPart: 'A',
    flawReasonVi:
      'Phần Action dùng hành động thô bạo (giật bút, đập xuống bàn) và đuổi học sinh ra hành lang (loại trừ khỏi quyền học tập), gây căng thẳng và làm gián đoạn lớp nhiều hơn.',
    modelCorrectedEn:
      'Approach the desk quietly, offer a silent hand cue or place a sticky note/bookmark next to their page, and whisper a calm redirection without halting the class.',
    modelExplanationVi:
      'Action mẫu xử lý nhẹ nhàng, không đối đầu, vừa dứt điểm tiếng ồn vừa giúp học sinh tiếp tục tham gia giờ đọc.',
    notableVocab: [
      { word: 'restless', ipa: '/ˈrestləs/', meaningVi: 'bồn chồn, không yên' },
      { word: 'non-disruptive', ipa: '/ˌnɒn dɪsˈrʌptɪv/', meaningVi: 'không gây gián đoạn' },
    ],
    notableGrammar: [
      {
        structure: 'while + V-ing (while supporting the student...)',
        usageVi: 'Diễn đạt hai mục tiêu diễn ra đồng thời trong phần Goal.',
      },
    ],
  },
  {
    id: 'mcq-t1-09',
    code: 'T1-09',
    topic: 'Homework',
    promptEn:
      'A usually diligent student looks panicked before their scheduled speaking presentation because they accidentally left their slide USB at home.',
    promptVi:
      'Một học sinh vốn chăm chỉ tỏ ra hoảng loạn trước lượt thuyết trình vì lỡ để quên USB chứa slide ở nhà.',
    action:
      'Reassure the student calmly, adjust the speaking order slightly to give them five minutes, and allow them to present using brief cue cards or a whiteboard sketch.',
    saying:
      '"Take a deep breath—accidents happen. You can use quick key points on the board today and send me your slides tonight for full visual feedback."',
    goal:
      'To prove to the entire class that strict technical rules matter much more than student effort or speaking content.',
    flawedPart: 'G',
    flawReasonVi:
      'Phần Goal đi ngược hoàn toàn với tinh thần hỗ trợ ở Action và Saying, đặt nặng quy tắc kỹ thuật cứng nhắc hơn năng lực nói và nỗ lực của học sinh.',
    modelCorrectedEn:
      'To ease the student’s anxiety and evaluate their genuine speaking competence rather than penalizing an honest technical oversight.',
    modelExplanationVi:
      'Goal mẫu tập trung vào giảm lo âu và đánh giá đúng năng lực nói thực chất của học sinh.',
    notableVocab: [
      { word: 'diligent', ipa: '/ˈdɪlɪdʒənt/', meaningVi: 'chăm chỉ, siêng năng' },
      { word: 'oversight', ipa: '/ˈəʊvəsaɪt/', meaningVi: 'sự sơ suất, bỏ sót vô tình' },
    ],
    notableGrammar: [
      {
        structure: 'rather than + V-ing (rather than penalizing...)',
        usageVi: 'Nhấn mạnh lựa chọn sư phạm ưu tiên hơn so với cách xử lý cứng nhắc.',
      },
    ],
  },
  {
    id: 'mcq-t1-10',
    code: 'T1-10',
    topic: 'Disengagement',
    promptEn:
      'While you are explaining a key grammar structure on the board, a student sitting in the back row puts on wireless earbuds under their hoodie.',
    promptVi:
      'Khi bạn đang giảng cấu trúc ngữ pháp trọng tâm trên bảng, một học sinh ngồi bàn cuối đeo tai nghe không dây giấu dưới mũ áo hoodie.',
    action:
      'Walk smoothly toward the back row while continuing the explanation, tap the desk lightly as a discreet signal, and check in with a quick comprehension prompt.',
    saying:
      '"Oh, since you clearly think you have mastered English already, why don’t you come up here and teach the rest of the lesson for me?"',
    goal:
      'To re-engage the student respectfully in the grammar explanation without creating a public power struggle.',
    flawedPart: 'S',
    flawReasonVi:
      'Phần Saying dùng giọng điệu châm biếm, thách thức ("why don’t you come up here and teach..."), dễ biến tình huống nhỏ thành cuộc đối đầu quyền lực trước lớp.',
    modelCorrectedEn:
      '"Please tuck your earbuds away for the next ten minutes, Huy—we are about to practice this pattern in pairs, and I would love your input on example two."',
    modelExplanationVi:
      'Saying mẫu yêu cầu dứt khoát nhưng tôn trọng, gắn thời lượng cụ thể ("next ten minutes") và kéo học sinh quay lại bài học bằng lời mời tích cực.',
    notableVocab: [
      { word: 'power struggle', ipa: '/ˈpaʊə ˌstrʌɡl/', meaningVi: 'cuộc đấu quyền lực/đối đầu căng thẳng' },
      { word: 're-engage', ipa: '/ˌriː ɪnˈɡeɪdʒ/', meaningVi: 'thu hút tham gia trở lại' },
    ],
    notableGrammar: [
      {
        structure: 'be about to + V-inf',
        usageVi: 'Báo hiệu hoạt động sắp diễn ra ngay lập tức để tạo động lực học sinh tập trung lại.',
      },
    ],
  },
];

export const MCQ_TYPE2_ITEMS: McqType2Item[] = [
  {
    id: 'mcq-t2-01',
    code: 'T2-01',
    topic: 'Cheating',
    situationEn:
      'During an individual grammar quiz, the teacher notices a student whispering questions to a neighbor. The teacher walks over, loudly tears the student’s quiz paper in half in front of the whole class, and announces that the student will receive zero for the entire term.',
    situationVi:
      'Trong bài kiểm tra ngữ pháp cá nhân, giáo viên thấy một học sinh thì thầm hỏi bài bạn bên cạnh. Giáo viên bước tới, xé đôi tờ bài làm của học sinh ngay trước cả lớp và tuyên bố em sẽ nhận điểm 0 cho cả học kỳ.',
    teacherHandlingEn:
      'Loudly tearing the paper in public and giving an immediate zero for the whole term without checking the context or speaking privately.',
    teacherHandlingVi:
      'Xé bài làm công khai trước lớp và tuyên bố điểm 0 cả học kỳ mà không tìm hiểu bối cảnh hay trao đổi riêng.',
    verdict: 'unsuitable',
    explanationVi:
      'Cách xử lý này không phù hợp về mặt sư phạm vì hành vi xé bài công khai làm tổn thương lòng tự trọng của học sinh, gây tâm lý hoảng sợ cho cả lớp, và mức phạt điểm 0 cả học kỳ là quá nặng, thiếu tính giáo dục và công bằng.',
    sampleExplanationsEn: [
      'This handling is unsuitable because tearing up a student’s paper in front of peers causes public humiliation and damages the teacher-student relationship.',
      'Moreover, giving a zero for the entire term is an overly harsh punishment that discourages future effort instead of teaching academic honesty.',
      'A better response would be to quietly separate the students or issue a firm private warning, then discuss the issue calmly after the quiz.',
    ],
    notableVocab: [
      { word: 'public humiliation', ipa: '/ˈpʌblɪk hjuːˌmɪliˈeɪʃn/', meaningVi: 'sự sỉ nhục công khai' },
      { word: 'overly harsh', ipa: '/ˈəʊvəli hɑːʃ/', meaningVi: 'quá khắc nghiệt' },
    ],
    notableGrammar: [
      {
        structure: 'This handling is unsuitable because + clause...',
        usageVi: 'Cấu trúc mở đầu mạch lạc khi đánh giá và nêu lý do trong bài thi viết.',
      },
      {
        structure: 'instead of + V-ing',
        usageVi: 'So sánh cách xử lý tiêu cực với mục tiêu giáo dục tích cực.',
      },
    ],
  },
  {
    id: 'mcq-t2-02',
    code: 'T2-02',
    topic: 'Tardiness',
    situationEn:
      'A student slips into the classroom fifteen minutes late looking exhausted and apologetic while the class is working on a reading task. The teacher smiles briefly, gestures toward an empty seat near the door, quietly drops off the handout without pausing the lesson, and checks in gently after class.',
    situationVi:
      'Một học sinh bước vào lớp muộn 15 phút với vẻ mệt mỏi và áy náy khi cả lớp đang làm bài đọc. Giáo viên mỉm cười nhẹ, ra hiệu ngồi vào ghế trống gần cửa, lặng lẽ đặt phiếu bài lên bàn mà không ngắt tiết học, rồi hỏi thăm nhẹ nhàng sau giờ.',
    teacherHandlingEn:
      'Welcoming the student discreetly into the task without halting the class, then checking on the reason privately afterward.',
    teacherHandlingVi:
      'Đón học sinh vào hoạt động một cách kín đáo không làm gián đoạn lớp, sau đó mới hỏi thăm nguyên nhân riêng sau giờ.',
    verdict: 'suitable',
    explanationVi:
      'Cách xử lý này rất phù hợp vì giáo viên vừa bảo vệ được sự tập trung của cả lớp, vừa thể hiện sự thấu cảm trước dấu hiệu mệt mỏi của học sinh, đồng thời vẫn có bước trao đổi riêng sau tiết học để nhắc nhở hoặc hỗ trợ kịp thời.',
    sampleExplanationsEn: [
      'This approach is suitable because it protects the flow of the reading lesson and avoids embarrassing the student in front of classmates.',
      'Checking in privately after class allows the teacher to learn whether there is a genuine personal or family issue behind the lateness and reinforce punctuality constructively.',
    ],
    notableVocab: [
      { word: 'protect the flow', ipa: '/prəˈtekt ðə fləʊ/', meaningVi: 'giữ mạch diễn tiến liền mạch' },
      { word: 'empathy', ipa: '/ˈempəθi/', meaningVi: 'sự thấu cảm' },
    ],
    notableGrammar: [
      {
        structure: 'allows + O + to V-inf',
        usageVi: 'Nêu lợi ích sư phạm của hành động giáo viên lựa chọn.',
      },
    ],
  },
  {
    id: 'mcq-t2-03',
    code: 'T2-03',
    topic: 'Group Conflict',
    situationEn:
      'Two members of a four-student group start arguing over who gets to present the main slides. The teacher walks quietly to their table, listens briefly to both sides, validates their eagerness to contribute, and guides them to split the talk into key findings and Q&A leadership.',
    situationVi:
      'Hai thành viên trong nhóm bốn người bắt đầu tranh cãi xem ai được thuyết trình phần slide chính. Giáo viên bước nhẹ tới bàn nhóm, lắng nghe ngắn gọn cả hai phía, ghi nhận tinh thần muốn đóng góp và hướng dẫn hai em chia phần trình bày kết quả chính và điều phối hỏi đáp.',
    teacherHandlingEn:
      'Mediating quietly at the table, validating both students’ motivation, and helping them divide presentation roles fairly.',
    teacherHandlingVi:
      'Hòa giải kín đáo tại bàn nhóm, ghi nhận động lực của cả hai và giúp phân chia vai trò thuyết trình công bằng.',
    verdict: 'suitable',
    explanationVi:
      'Cách xử lý phù hợp vì giáo viên chuyển hóa xung đột thành cơ hội rèn kỹ năng thương lượng và phân công nhiệm vụ công bằng, không áp đặt độc đoán hay làm gián đoạn các nhóm khác.',
    sampleExplanationsEn: [
      'The teacher’s handling is suitable because it resolves the disagreement quietly without disrupting other groups.',
      'By validating both students’ enthusiasm and co-creating clear speaking roles, the teacher models fair conflict resolution and encourages shared ownership.',
    ],
    notableVocab: [
      { word: 'mediate', ipa: '/ˈmiːdieɪt/', meaningVi: 'hòa giải, làm trung gian' },
      { word: 'shared ownership', ipa: '/ʃeəd ˈəʊnəʃɪp/', meaningVi: 'tinh thần cùng làm chủ nhiệm vụ' },
    ],
    notableGrammar: [
      {
        structure: 'By + V-ing, the teacher + V...',
        usageVi: 'Giải thích cơ chế tạo ra hiệu quả tích cực từ hành động sư phạm.',
      },
    ],
  },
  {
    id: 'mcq-t2-04',
    code: 'T2-04',
    topic: 'Grade Dispute',
    situationEn:
      'After class, a student politely asks why two points were deducted on a short-answer question. Without glancing at the worksheet, the teacher replies that teacher grades are final and warns the student not to question grading decisions.',
    situationVi:
      'Sau giờ học, một học sinh lễ phép hỏi vì sao em bị trừ hai điểm ở câu trả lời ngắn. Không thèm nhìn vào bài, giáo viên đáp rằng điểm của giáo viên là quyết định cuối cùng và cảnh báo học sinh không được thắc mắc.',
    teacherHandlingEn:
      'Refusing to review the worksheet and warning the student never to question teacher grading decisions.',
    teacherHandlingVi:
      'Từ chối xem lại bài làm và cảnh cáo học sinh không được chất vấn quyết định chấm điểm của giáo viên.',
    verdict: 'unsuitable',
    explanationVi:
      'Cách xử lý không phù hợp vì học sinh đã hỏi rất lịch sự và có quyền được hiểu tiêu chí chấm điểm để tiến bộ. Phản ứng khép kín của giáo viên làm mất niềm tin vào sự công bằng và cản trở việc học từ lỗi sai.',
    sampleExplanationsEn: [
      'This response is unsuitable because the student approached the teacher respectfully seeking clarification, which is a healthy part of learning.',
      'Dismissing valid questions without checking the paper undermines fairness and transparency, and may discourage students from caring about feedback.',
    ],
    notableVocab: [
      { word: 'undermine', ipa: '/ˌʌndəˈmaɪn/', meaningVi: 'làm suy yếu, xói mòn' },
      { word: 'clarification', ipa: '/ˌklærəfɪˈkeɪʃn/', meaningVi: 'sự giải thích làm rõ' },
    ],
    notableGrammar: [
      {
        structure: 'Dismissing + N + undermines + N',
        usageVi: 'Dùng danh động từ làm chủ ngữ để phê bình tác hại của một hành động.',
      },
    ],
  },
  {
    id: 'mcq-t2-05',
    code: 'T2-05',
    topic: 'Disengagement',
    situationEn:
      'Halfway through an afternoon grammar session, several students look drowsy and stop taking notes. Seeing the dip in energy, the teacher pauses the lecture for a brisk three-minute "stand and swap examples" pair activity before returning to the main exercise.',
    situationVi:
      'Giữa buổi học ngữ pháp buổi chiều, nhiều học sinh có vẻ uể oải và ngừng ghi chép. Nhận thấy năng lượng lớp giảm sút, giáo viên tạm dừng giảng bài cho hoạt động đứng dậy trao đổi ví dụ theo cặp trong ba phút rồi mới quay lại bài tập chính.',
    teacherHandlingEn:
      'Recognizing the energy drop and inserting a brief, purposeful movement-and-pair activity tied to the lesson.',
    teacherHandlingVi:
      'Nhận diện sự giảm năng lượng và chèn một hoạt động vận động theo cặp ngắn gọn, gắn chặt với mục tiêu bài học.',
    verdict: 'suitable',
    explanationVi:
      'Cách xử lý này rất phù hợp vì giáo viên linh hoạt điều chỉnh nhịp độ tiết học theo trạng thái thực tế của người học, dùng hoạt động vận động ngắn vẫn phục vụ đúng nội dung ngữ pháp đang học.',
    sampleExplanationsEn: [
      'This strategy is suitable because the teacher reads the room accurately and responds with a purposeful brain break instead of forcing tired students through a long lecture.',
      'Keeping the three-minute activity aligned with the grammar target restores focus efficiently without wasting instructional time.',
    ],
    notableVocab: [
      { word: 'read the room', ipa: '/riːd ðə ruːm/', meaningVi: 'quan sát và nắm bắt không khí lớp học' },
      { word: 'purposeful', ipa: '/ˈpɜːpəsfl/', meaningVi: 'có mục đích rõ ràng' },
    ],
    notableGrammar: [
      {
        structure: 'instead of + V-ing',
        usageVi: 'Nêu sự vượt trội của phương pháp linh hoạt so với giảng dạy cứng nhắc.',
      },
    ],
  },
  {
    id: 'mcq-t2-06',
    code: 'T2-06',
    topic: 'Homework',
    situationEn:
      'When collecting homework, the teacher discovers that nearly half the class failed to complete a complex grammar worksheet. Without asking why, the teacher doubles the homework load for everyone as a collective consequence.',
    situationVi:
      'Khi thu bài tập về nhà, giáo viên phát hiện gần nửa lớp không hoàn thành phiếu bài tập ngữ pháp khá phức tạp. Không hỏi nguyên nhân, giáo viên nhân đôi lượng bài tập cho cả lớp như một hình phạt tập thể.',
    teacherHandlingEn:
      'Doubling the homework assignment for the whole class without investigating whether instructions or difficulty caused the issue.',
    teacherHandlingVi:
      'Nhân đôi bài tập về nhà cho cả lớp mà không tìm hiểu xem hướng dẫn chưa rõ hay độ khó vượt quá sức.',
    verdict: 'unsuitable',
    explanationVi:
      'Không phù hợp vì khi gần nửa lớp không làm được bài, đó thường là dấu hiệu cho thấy hướng dẫn trên lớp chưa đủ rõ hoặc bài quá khó. Phạt tập thể làm cả những em làm bài đầy đủ bị oan và gây chán ghét bài tập về nhà.',
    sampleExplanationsEn: [
      'This decision is unsuitable because when half a class struggles with homework, the teacher should first check whether instructions or scaffolding were insufficient.',
      'Collective punishment is unfair to students who completed the work and turns homework into a negative penalty rather than helpful practice.',
    ],
    notableVocab: [
      { word: 'scaffolding', ipa: '/ˈskæfəldɪŋ/', meaningVi: 'sự hỗ trợ từng bước của giáo viên' },
      { word: 'collective punishment', ipa: '/kəˈlektɪv ˈpʌnɪʃmənt/', meaningVi: 'hình phạt tập thể' },
    ],
    notableGrammar: [
      {
        structure: 'turns + N + into + N rather than + N',
        usageVi: 'Phân tích tác động ngược của hình phạt lên thái độ học tập.',
      },
    ],
  },
  {
    id: 'mcq-t2-07',
    code: 'T2-07',
    topic: 'Disruption',
    situationEn:
      'An eager student keeps shouting out answers immediately, leaving quieter classmates no chance to think. The teacher warmly acknowledges the student’s enthusiasm, introduces a silent five-second "think time" before hands go up, and uses pair-sharing first.',
    situationVi:
      'Một học sinh hăng hái liên tục hét to đáp án ngay lập tức khiến các bạn trầm tính không kịp suy nghĩ. Giáo viên ghi nhận sự nhiệt tình của em, áp dụng quy tắc "5 giây suy nghĩ im lặng" trước khi giơ tay và cho thảo luận cặp trước.',
    teacherHandlingEn:
      'Validating the student’s eagerness while introducing structured wait time and think-pair-share routines.',
    teacherHandlingVi:
      'Ghi nhận sự nhiệt tình của học sinh đồng thời thiết lập thời gian chờ suy nghĩ và quy trình thảo luận cặp.',
    verdict: 'suitable',
    explanationVi:
      'Cách xử lý phù hợp vì giáo viên không dập tắt sự hăng hái của học sinh nhanh nhạy mà xây dựng quy trình sư phạm rõ ràng (wait time + think-pair-share) để mọi học sinh đều có cơ hội tham gia.',
    sampleExplanationsEn: [
      'This handling is suitable because it preserves the eager student’s motivation while giving quieter learners fair processing time.',
      'Using wait time and think-pair-share creates balanced classroom participation without criticizing anyone.',
    ],
    notableVocab: [
      { word: 'wait time', ipa: '/weɪt taɪm/', meaningVi: 'thời gian chờ để học sinh suy nghĩ' },
      { word: 'processing time', ipa: '/ˈprəʊsesɪŋ taɪm/', meaningVi: 'thời gian xử lý thông tin' },
    ],
    notableGrammar: [
      {
        structure: 'while + V-ing (while giving quieter learners...)',
        usageVi: 'Diễn tả sự cân bằng giữa hai nhóm đối tượng học sinh trong lớp.',
      },
    ],
  },
  {
    id: 'mcq-t2-08',
    code: 'T2-08',
    topic: 'Cheating',
    situationEn:
      'Two close friends hand in identical paragraph structures on a take-home reflection. Without speaking to either student first, the teacher emails both sets of parents accusing both students of deliberate cheating, even though one had only shared an example outline.',
    situationVi:
      'Hai người bạn thân nộp bài viết cảm nhận tại nhà có cấu trúc đoạn giống hệt nhau. Chưa trao đổi với hai học sinh, giáo viên gửi email cho phụ huynh cả hai em tố cáo hành vi gian lận có chủ đích, dù thực tế một em chỉ cho bạn mượn dàn ý tham khảo.',
    teacherHandlingEn:
      'Emailing parents immediately with cheating accusations before interviewing the two students to establish the facts.',
    teacherHandlingVi:
      'Gửi email tố cáo gian lận cho phụ huynh ngay lập tức trước khi trò chuyện với hai học sinh để xác minh sự thật.',
    verdict: 'unsuitable',
    explanationVi:
      'Không phù hợp vì giáo viên đã bỏ qua bước xác minh sự việc và quy kết vội vàng ("deliberate cheating"), gây căng thẳng không cần thiết với gia đình và đánh mất lòng tin của học sinh.',
    sampleExplanationsEn: [
      'This action is unsuitable because the teacher escalated the matter to parents before gathering facts directly from the students.',
      'A fair teacher holds a calm private conversation first to distinguish between intentional copying and misunderstood collaboration.',
    ],
    notableVocab: [
      { word: 'escalate', ipa: '/ˈeskəleɪt/', meaningVi: 'đẩy sự việc lên mức căng thẳng hơn' },
      { word: 'distinguish between', ipa: '/dɪˈstɪŋɡwɪʃ bɪˈtwiːn/', meaningVi: 'phân biệt giữa' },
    ],
    notableGrammar: [
      {
        structure: 'before + V-ing (before gathering facts...)',
        usageVi: 'Chỉ ra lỗi trình tự xử lý vội vàng của giáo viên.',
      },
    ],
  },
  {
    id: 'mcq-t2-09',
    code: 'T2-09',
    topic: 'Tardiness',
    situationEn:
      'A student arrives six minutes late because a morning city bus broke down. Following a rigid personal rule, the teacher locks the classroom door from the inside and leaves the student standing in the corridor for twenty minutes, missing the core grammar explanation.',
    situationVi:
      'Một học sinh đến muộn sáu phút do xe buýt buổi sáng bị hỏng. Theo quy tắc cứng nhắc tự đặt ra, giáo viên khóa cửa lớp từ bên trong và bắt học sinh đứng ngoài hành lang suốt hai mươi phút, bỏ lỡ phần giảng ngữ pháp trọng tâm.',
    teacherHandlingEn:
      'Locking the student outside in the corridor for twenty minutes as a consequence for a late bus.',
    teacherHandlingVi:
      'Khóa cửa bắt học sinh đứng ngoài hành lang hai mươi phút vì lý do xe buýt đến muộn.',
    verdict: 'unsuitable',
    explanationVi:
      'Không phù hợp vì việc khóa cửa đuổi học sinh ra ngoài vừa mất an toàn, vừa tước quyền được học phần kiến thức cốt lõi của em ấy, đặc biệt khi lý do đến muộn nằm ngoài tầm kiểm soát.',
    sampleExplanationsEn: [
      'This handling is unsuitable because excluding a student from the classroom causes avoidable learning loss and raises safety concerns.',
      'Punishing a student for an uncontrollable bus delay is unfair; the teacher should let the student enter quietly and review any pattern of lateness privately.',
    ],
    notableVocab: [
      { word: 'learning loss', ipa: '/ˈlɜːnɪŋ lɒs/', meaningVi: 'sự hụt kiến thức/mất bài học' },
      { word: 'uncontrollable', ipa: '/ˌʌnkənˈtrəʊləbl/', meaningVi: 'ngoài tầm kiểm soát' },
    ],
    notableGrammar: [
      {
        structure: 'V-ing + causes + N + and raises + N',
        usageVi: 'Trình bày hai hệ quả tiêu cực của một quyết định sư phạm sai lầm.',
      },
    ],
  },
  {
    id: 'mcq-t2-10',
    code: 'T2-10',
    topic: 'Grade Dispute',
    situationEn:
      'A student feels their oral presentation score is lower than expected and asks to discuss it. The teacher sets aside five minutes during break time, walks through the analytical rubric descriptors together with the student, points out two strong areas, and explains one concrete target for next time.',
    situationVi:
      'Một học sinh cảm thấy điểm thuyết trình nói của mình thấp hơn kỳ vọng và xin trao đổi. Giáo viên dành năm phút giờ ra chơi, cùng học sinh rà lại từng tiêu chí trong rubric, chỉ ra hai điểm làm tốt và giải thích một mục tiêu cụ thể để cải thiện lần sau.',
    teacherHandlingEn:
      'Scheduling a calm five-minute break review using the rubric to highlight strengths and one clear improvement target.',
    teacherHandlingVi:
      'Sắp xếp 5 phút giờ ra chơi trao đổi bình tĩnh dựa trên rubric để nêu điểm mạnh và một mục tiêu cải thiện rõ ràng.',
    verdict: 'suitable',
    explanationVi:
      'Rất phù hợp vì giáo viên tôn trọng thắc mắc của học sinh, sử dụng tiêu chí chấm điểm minh bạch (rubric) và cân bằng giữa ghi nhận điểm mạnh với định hướng cải thiện cụ thể.',
    sampleExplanationsEn: [
      'This approach is suitable because reviewing the rubric together makes grading transparent, objective, and educational.',
      'Highlighting both strengths and a concrete next step helps the student accept the feedback constructively and stay motivated.',
    ],
    notableVocab: [
      { word: 'analytical rubric', ipa: '/ˌænəˈlɪtɪkl ˈruːbrɪk/', meaningVi: 'bảng tiêu chí đánh giá chi tiết' },
      { word: 'constructive feedback', ipa: '/kənˈstrʌktɪv ˈfiːdbæk/', meaningVi: 'phản hồi mang tính xây dựng' },
    ],
    notableGrammar: [
      {
        structure: 'helps + O + V-inf + and stay + adj',
        usageVi: 'Nhấn mạnh tác động tích cực của phản hồi đối với động lực học sinh.',
      },
    ],
  },
];

export const MCQ_TYPE3_ITEMS: McqType3Item[] = [
  {
    id: 'mcq-t3-01',
    code: 'T3-01',
    topic: 'Disruption',
    promptEn:
      'Two students sitting in the back keep passing paper notes and giggling while you are giving instructions for a group task.',
    promptVi:
      'Hai học sinh ngồi bàn cuối liên tục chuyền giấy và cười khúc khích khi bạn đang hướng dẫn nhiệm vụ làm việc nhóm.',
    missingPart: 'saying',
    givenActionOrSayingEn:
      'Action: Pause briefly, make calm eye contact, walk casually toward the back row while continuing instructions, and speak to the two students quietly once the class starts the task.',
    givenGoalEn:
      'Goal: To stop the off-task distraction smoothly without embarrassing the students or derailing the whole class’s instructions.',
    requiredCount: 3,
    options: [
      {
        letter: 'A',
        textEn: '"Eyes up here for one minute, everyone—let’s make sure each group knows step one before we move."',
        textVi: '"Cả lớp hướng mắt lên đây một phút nhé—hãy chắc chắn mỗi nhóm đều nắm rõ bước một trước khi di chuyển."',
        isCorrect: true,
        reasonVi: 'Đúng: Tái thu hút sự chú ý của cả lớp (bao gồm hai bạn bàn cuối) một cách tích cực, không bêu tên.',
      },
      {
        letter: 'B',
        textEn: '"Read that note out loud to the entire class right now since it seems so hilarious!"',
        textVi: '"Đọc to mẩu giấy đó cho cả lớp nghe ngay lập tức vì trông hai em cười vui quá nhỉ!"',
        isCorrect: false,
        reasonVi: 'Sai: Bêu riếu và xâm phạm quyền riêng tư của học sinh trước lớp, gây đối đầu căng thẳng.',
      },
      {
        letter: 'C',
        textEn: '"Please put the note away for now, Lan and Nam. Which step of the task is your group starting with?"',
        textVi: '"Lan và Nam cất mẩu giấy đi nhé. Nhóm hai em sẽ bắt đầu từ bước nào của nhiệm vụ?"',
        isCorrect: true,
        reasonVi: 'Đúng: Nhắc nhẹ dứt khoát và dùng câu hỏi định hướng kéo ngay hai học sinh quay lại nhiệm vụ.',
      },
      {
        letter: 'D',
        textEn: '"If you two do not want to be here, go stand outside the door until the bell rings."',
        textVi: '"Nếu hai em không muốn học thì ra đứng ngoài cửa đến hết tiết đi."',
        isCorrect: false,
        reasonVi: 'Sai: Đuổi học sinh ra khỏi lớp vì lỗi nhỏ làm mất quyền học tập và gây gián đoạn lớn hơn.',
      },
      {
        letter: 'E',
        textEn: '"I need your focus on the task guidelines now—let’s check in together once your group gets started."',
        textVi: '"Cô/thầy cần hai em tập trung vào hướng dẫn bài ngay bây giờ—chúng ta sẽ trao đổi thêm khi nhóm bắt đầu làm."',
        isCorrect: true,
        reasonVi: 'Đúng: Nêu kỳ vọng rõ ràng, tôn trọng và giữ được mạch bài học chung.',
      },
      {
        letter: 'F',
        textEn: '"You two are the most disrespectful students in this entire school."',
        textVi: '"Hai em là những học sinh thiếu tôn trọng nhất cái trường này đấy."',
        isCorrect: false,
        reasonVi: 'Sai: Dán nhãn công kích nhân phẩm học sinh, phản sư phạm hoàn toàn.',
      },
    ],
    summaryExplanationVi:
      'Ba câu Saying phù hợp (A, C, E) đều giữ bình tĩnh, không bêu xấu, đồng thời kéo sự chú ý của học sinh trở lại đúng hướng dẫn nhiệm vụ.',
    notableVocab: [
      { word: 'derail', ipa: '/dɪˈreɪl/', meaningVi: 'làm chệch hướng, phá hỏng tiến trình' },
      { word: 'off-task distraction', ipa: '/ˌɒf tɑːsk dɪˈstrækʃn/', meaningVi: 'sự xao nhãng ngoài nhiệm vụ' },
    ],
  },
  {
    id: 'mcq-t3-02',
    code: 'T3-02',
    topic: 'Homework',
    promptEn:
      'A diligent student arrives looking anxious and admits before class that they could not finish the online quiz because their home Wi-Fi went down all evening.',
    promptVi:
      'Một học sinh chăm chỉ đến lớp với vẻ lo âu và thú nhận trước giờ học rằng em chưa làm xong bài quiz trực tuyến vì mạng Wi-Fi ở nhà mất suốt tối qua.',
    missingPart: 'saying',
    givenActionOrSayingEn:
      'Action: Listen empathetically before the bell, check the student’s past completion record, and offer an offline printed version or a short extension window.',
    givenGoalEn:
      'Goal: To accommodate a genuine technical obstacle fairly while still ensuring the student completes the essential practice.',
    requiredCount: 2,
    options: [
      {
        letter: 'A',
        textEn: '"That sounds like a convenient excuse—everyone says their Wi-Fi died when they are lazy."',
        textVi: '"Nghe như cái cớ tiện lợi nhỉ—ai lười chẳng bảo nhà mất Wi-Fi."',
        isCorrect: false,
        reasonVi: 'Sai: Nghi ngờ thiếu căn cứ và xúc phạm một học sinh vốn chăm chỉ.',
      },
      {
        letter: 'B',
        textEn: '"Thanks for telling me honestly beforehand. You can take this printed copy now or submit online by tomorrow morning."',
        textVi: '"Cảm ơn em đã trung thực báo trước. Em có thể làm bản in này hoặc nộp trực tuyến trước sáng mai nhé."',
        isCorrect: true,
        reasonVi: 'Đúng: Ghi nhận sự trung thực và đưa ra phương án linh hoạt công bằng mà vẫn đảm bảo hoàn thành bài.',
      },
      {
        letter: 'C',
        textEn: '"Don’t bother doing the quiz at all; missing homework doesn’t really matter in this class."',
        textVi: '"Thôi khỏi cần làm bài quiz nữa; thiếu bài tập về nhà trong lớp này không quan trọng đâu."',
        isCorrect: false,
        reasonVi: 'Sai: Bỏ luôn yêu cầu học tập, trái với Goal là vẫn đảm bảo em hoàn thành bài luyện tập.',
      },
      {
        letter: 'D',
        textEn: '"I appreciate your honesty. Let’s use a quick paper version during break or extend your online window until 8 a.m. tomorrow."',
        textVi: '"Thầy/cô trân trọng sự trung thực của em. Em có thể làm bản giấy nhanh giờ ra chơi hoặc thầy/cô gia hạn bài online đến 8 giờ sáng mai."',
        isCorrect: true,
        reasonVi: 'Đúng: Thể hiện sự thấu cảm, tôn trọng và giữ nguyên chuẩn mực hoàn thành bài.',
      },
      {
        letter: 'E',
        textEn: '"Zero marks automatically—technical problems are never my concern."',
        textVi: '"Tự động 0 điểm—vấn đề kỹ thuật không bao giờ là việc của tôi."',
        isCorrect: false,
        reasonVi: 'Sai: Cứng nhắc vô cảm, bỏ qua hoàn cảnh khách quan ngoài ý muốn.',
      },
      {
        letter: 'F',
        textEn: '"Stand up and explain to the whole class why you failed to submit your work."',
        textVi: '"Đứng lên giải thích trước cả lớp vì sao em không nộp bài đi."',
        isCorrect: false,
        reasonVi: 'Sai: Làm bẽ mặt học sinh dù em đã chủ động báo trung thực trước giờ.',
      },
    ],
    summaryExplanationVi:
      'Hai phương án B và D vừa ghi nhận sự trung thực của học sinh, vừa đưa ra giải pháp thay thế hợp lý (bản in hoặc gia hạn ngắn) khớp với Goal.',
    notableVocab: [
      { word: 'accommodate', ipa: '/əˈkɒmədeɪt/', meaningVi: 'hỗ trợ điều chỉnh linh hoạt' },
      { word: 'beforehand', ipa: '/bɪˈfɔːhænd/', meaningVi: 'trước đó, từ trước' },
    ],
  },
  {
    id: 'mcq-t3-03',
    code: 'T3-03',
    topic: 'Disengagement',
    promptEn:
      'A student who speaks softly is asked to share their opinion in a whole-class discussion, and immediately freezes and looks down at their desk.',
    promptVi:
      'Một học sinh nói nhỏ được mời nêu ý kiến trước cả lớp liền khựng lại, căng thẳng và cúi gằm mặt xuống bàn.',
    missingPart: 'saying',
    givenActionOrSayingEn:
      'Action: Wait calmly for a few seconds without pressuring them, lower the spotlight by allowing a quick peer check or a simpler starter prompt, and thank any effort.',
    givenGoalEn:
      'Goal: To reduce speaking anxiety and help the student build confidence gradually in a supportive classroom climate.',
    requiredCount: 3,
    options: [
      {
        letter: 'A',
        textEn: '"Take your time—would you like 20 seconds to check your idea with your partner first before sharing?"',
        textVi: '"Cứ từ từ nhé—em có muốn dành 20 giây trao đổi nhanh ý tưởng với bạn bên cạnh trước khi chia sẻ không?"',
        isCorrect: true,
        reasonVi: 'Đúng: Giảm áp lực "sân khấu", tạo điểm tựa an toàn qua trao đổi cặp trước khi nói trước lớp.',
      },
      {
        letter: 'B',
        textEn: '"Why are you just staring at your desk? Speak louder or I will mark you absent from participation!"',
        textVi: '"Sao cứ nhìn chằm chằm xuống bàn thế? Nói to lên không tôi đánh dấu không tham gia phát biểu bây giờ!"',
        isCorrect: false,
        reasonVi: 'Sai: Đe dọa và gây áp lực tâm lý nặng nề, làm học sinh càng sợ nói hơn.',
      },
      {
        letter: 'C',
        textEn: '"No rush at all. You can start with just one key word or phrase from your notes, and we will build on it together."',
        textVi: '"Không việc gì phải vội. Em có thể bắt đầu bằng một từ khóa hoặc cụm từ trong vở, cả lớp sẽ cùng mở rộng."',
        isCorrect: true,
        reasonVi: 'Đúng: Chia nhỏ yêu cầu (chỉ cần một từ khóa), giúp học sinh dễ bước qua rào cản lo âu.',
      },
      {
        letter: 'D',
        textEn: '"Fine, clearly you didn’t prepare anything. Let’s move on to someone who actually tries."',
        textVi: '"Được rồi, rõ ràng em chẳng chuẩn bị gì cả. Chuyển sang bạn nào thực sự cố gắng đi."',
        isCorrect: false,
        reasonVi: 'Sai: Quy chụp thiếu công bằng và làm học sinh tổn thương trước tập thể.',
      },
      {
        letter: 'E',
        textEn: '"If you prefer, you can point to the sentence you wrote in your notebook and I can read it aloud with you."',
        textVi: '"Nếu em thấy thoải mái hơn, em có thể chỉ vào câu em viết trong vở rồi cô/thầy đọc cùng em nhé."',
        isCorrect: true,
        reasonVi: 'Đúng: Đồng hành nhẹ nhàng, giữ cho học sinh cảm giác thành công mà không bị ép buộc.',
      },
      {
        letter: 'F',
        textEn: '"Everyone, let’s clap sarcastically until they finally say something."',
        textVi: '"Cả lớp vỗ tay giục bạn ấy nói xem nào!"',
        isCorrect: false,
        reasonVi: 'Sai: Tạo áp lực tập thể và trêu chọc gây sang chấn tâm lý.',
      },
    ],
    summaryExplanationVi:
      'Ba câu Saying A, C, E đều giúp hạ thấp ngưỡng lo âu bằng cách cho kiểm tra với bạn, chia nhỏ câu trả lời thành từ khóa, hoặc giáo viên đọc cùng.',
    notableVocab: [
      { word: 'speaking anxiety', ipa: '/ˈspiːkɪŋ æŋˈzaɪəti/', meaningVi: 'nỗi lo âu khi nói trước đám đông' },
      { word: 'lower the spotlight', ipa: '/ˈləʊə ðə ˈspɒtlaɪt/', meaningVi: 'giảm áp lực bị cả lớp đổ dồn ánh nhìn' },
    ],
  },
  {
    id: 'mcq-t3-04',
    code: 'T3-04',
    topic: 'Grade Dispute',
    promptEn:
      'A student sees a lower-than-expected speaking score on the rubric and immediately sighs loudly and mutters that grading is biased.',
    promptVi:
      'Một học sinh thấy điểm nói trên bảng tiêu chí thấp hơn mong đợi liền thở dài to và lẩm bẩm rằng việc chấm điểm có sự thiên vị.',
    missingPart: 'saying',
    givenActionOrSayingEn:
      'Action: Stay calm, refrain from arguing during active class time, and invite the student for a transparent rubric walkthrough right after class.',
    givenGoalEn:
      'Goal: To maintain emotional composure in class while giving the student fair, evidence-based feedback on their performance.',
    requiredCount: 2,
    options: [
      {
        letter: 'A',
        textEn: '"I understand you feel disappointed with that score. Let’s look through each rubric criterion together right after the bell."',
        textVi: '"Thầy/cô hiểu em đang thất vọng với điểm số này. Ngay khi hết tiết, chúng ta sẽ cùng xem kỹ từng tiêu chí rubric nhé."',
        isCorrect: true,
        reasonVi: 'Đúng: Công nhận cảm xúc của học sinh và hẹn đối thoại minh bạch dựa trên tiêu chí sau giờ.',
      },
      {
        letter: 'B',
        textEn: '"How dare you call me biased? Keep muttering and I will fail you on the spot!"',
        textVi: '"Sao em dám bảo tôi thiên vị? Còn lẩm bẩm nữa tôi cho trượt tại chỗ bây giờ!"',
        isCorrect: false,
        reasonVi: 'Sai: Phản ứng nóng nảy, đe dọa quyền lực và làm bùng phát xung đột giữa lớp.',
      },
      {
        letter: 'C',
        textEn: '"Please hold your questions for two minutes until class wraps up—I will show you my exact notes on your fluency and accuracy."',
        textVi: '"Em giữ thắc mắc thêm hai phút đến lúc hết giờ nhé—cô/thầy sẽ cho em xem ghi chú cụ thể về độ trôi chảy và chính xác của em."',
        isCorrect: true,
        reasonVi: 'Đúng: Giữ trật tự tiết học và cam kết cung cấp bằng chứng đánh giá cụ thể.',
      },
      {
        letter: 'D',
        textEn: '"If you think you know better than me, write your own score on the paper."',
        textVi: '"Nếu em nghĩ em giỏi hơn tôi thì tự viết điểm vào bài đi."',
        isCorrect: false,
        reasonVi: 'Sai: Mỉa mai, thiếu chuyên nghiệp sư phạm.',
      },
      {
        letter: 'E',
        textEn: '"Tell the whole class which student you think got special treatment so we can vote on it."',
        textVi: '"Nói cho cả lớp nghe xem em nghĩ bạn nào được ưu ái để cả lớp bỏ phiếu nào."',
        isCorrect: false,
        reasonVi: 'Sai: Kéo cả lớp vào tranh cãi nội bộ, gây chia rẽ và mất kiểm soát.',
      },
      {
        letter: 'F',
        textEn: '"I never explain my grades to students; accept it and stay quiet."',
        textVi: '"Tôi không bao giờ giải thích điểm cho học sinh; chấp nhận đi và im lặng."',
        isCorrect: false,
        reasonVi: 'Sai: Thiếu minh bạch và trái ngược với Goal hướng tới phản hồi dựa trên bằng chứng.',
      },
    ],
    summaryExplanationVi:
      'A và C là hai câu nói chuyên nghiệp nhất: giữ bình tĩnh, tách xung đột khỏi thời gian học chung và hẹn rà soát bằng chứng cụ thể.',
    notableVocab: [
      { word: 'composure', ipa: '/kəmˈpəʊʒə(r)/', meaningVi: 'sự điềm tĩnh, tự chủ' },
      { word: 'evidence-based', ipa: '/ˈevɪdəns beɪst/', meaningVi: 'dựa trên bằng chứng cụ thể' },
    ],
  },
  {
    id: 'mcq-t3-05',
    code: 'T3-05',
    topic: 'Group Conflict',
    promptEn:
      'Midway through a debate prep, one student crosses their arms and refuses to speak because their teammates rejected their topic angle.',
    promptVi:
      'Giữa giờ chuẩn bị tranh biện, một học sinh khoanh tay quay đi và từ chối nói chuyện vì các bạn trong nhóm không chọn hướng lập luận của em ấy.',
    missingPart: 'saying',
    givenActionOrSayingEn:
      'Action: Approach the group calmly, listen briefly to why the student felt unheard, and help the team integrate ideas or assign a clear counter-argument role.',
    givenGoalEn:
      'Goal: To help the student feel valued again and guide the group toward constructive compromise and active collaboration.',
    requiredCount: 3,
    options: [
      {
        letter: 'A',
        textEn: '"Grow up and stop sulking—the majority voted, so your idea doesn’t matter anymore."',
        textVi: '"Lớn rồi đừng giận dỗi nữa—đa số đã bỏ phiếu rồi, ý của em không còn quan trọng đâu."',
        isCorrect: false,
        reasonVi: 'Sai: Coi thường cảm xúc của học sinh và phủ nhận giá trị đóng góp của em.',
      },
      {
        letter: 'B',
        textEn: '"I see you worked hard on that angle, Minh. Let’s look at how your point could strengthen the team’s rebuttal section."',
        textVi: '"Cô/thầy thấy Minh đã nghĩ rất kỹ hướng lập luận đó. Hãy xem ý của em có thể làm mạnh phần phản biện của nhóm thế nào nhé."',
        isCorrect: true,
        reasonVi: 'Đúng: Ghi nhận công sức của học sinh và tìm vị trí thực chất cho ý tưởng đó trong sản phẩm nhóm.',
      },
      {
        letter: 'C',
        textEn: '"Every strong debate needs both main points and counter-arguments—could you take charge of anticipating the other side’s objections?"',
        textVi: '"Bài tranh biện mạnh luôn cần cả luận điểm chính và phản biện—em phụ trách dự đoán các ý kiến phản đối từ đội bạn nhé?"',
        isCorrect: true,
        reasonVi: 'Đúng: Giao vai trò có giá trị cao, phù hợp với tư duy phản biện của học sinh.',
      },
      {
        letter: 'D',
        textEn: '"Group members, kick them out if they keep sitting silently like that."',
        textVi: '"Các bạn trong nhóm cứ loại bạn ấy ra nếu bạn ấy còn ngồi im như vậy."',
        isCorrect: false,
        reasonVi: 'Sai: Kích động chia rẽ và loại trừ thành viên trong nhóm.',
      },
      {
        letter: 'E',
        textEn: '"Let’s pause for thirty seconds so each person hears why Minh’s point matters, then combine your best two ideas."',
        textVi: '"Cả nhóm dừng 30 giây nghe rõ vì sao ý của Minh đáng giá, rồi ghép hai ý hay nhất lại nhé."',
        isCorrect: true,
        reasonVi: 'Đúng: Tạo không gian lắng nghe tôn trọng và hướng dẫn kỹ năng thỏa hiệp xây dựng.',
      },
      {
        letter: 'F',
        textEn: '"Just sit there silently and take a zero for teamwork while the others work."',
        textVi: '"Cứ ngồi im đó nhận điểm 0 làm việc nhóm trong khi các bạn khác làm đi."',
        isCorrect: false,
        reasonVi: 'Sai: Bỏ mặc học sinh thu mình, không thực hiện vai trò điều phối sư phạm.',
      },
    ],
    summaryExplanationVi:
      'B, C và E đều giúp học sinh cảm thấy được lắng nghe, tôn trọng và biến sự bất đồng thành đóng góp cụ thể cho bài tranh biện của nhóm.',
    notableVocab: [
      { word: 'compromise', ipa: '/ˈkɒmprəmaɪz/', meaningVi: 'sự thỏa hiệp, dung hòa' },
      { word: 'rebuttal', ipa: '/rɪˈbʌtl/', meaningVi: 'phần phản biện, bác bỏ' },
    ],
  },
  {
    id: 'mcq-t3-06',
    code: 'T3-06',
    topic: 'Cheating',
    promptEn:
      'While proctoring a writing test, you spot a student glancing toward a classmate’s paper across the narrow aisle.',
    promptVi:
      'Khi coi bài kiểm tra viết, bạn thấy một học sinh liếc nhìn sang bài của bạn ngồi bên cạnh qua lối đi hẹp.',
    missingPart: 'action',
    givenActionOrSayingEn:
      'Saying: "Please keep your eyes on your own worksheet, Hoa. Let’s check in quietly after the test if anything felt unclear."',
    givenGoalEn:
      'Goal: To stop potential copying immediately without disrupting nearby test-takers or publicly shaming the student.',
    requiredCount: 3,
    options: [
      {
        letter: 'A',
        textEn: 'Walk quietly down the aisle and stand calmly near the two desks for a short moment to signal awareness discreetly.',
        textVi: 'Bước nhẹ xuống lối đi và đứng bình tĩnh gần hai bàn trong giây lát để phát tín hiệu nhắc nhở kín đáo.',
        isCorrect: true,
        reasonVi: 'Đúng: Sự hiện diện gần (proximity control) giúp chấm dứt hành vi ngay lập tức mà không gây ồn ào.',
      },
      {
        letter: 'B',
        textEn: 'Shout across the room from the podium so every student stops writing and stares at Hoa.',
        textVi: 'Hét to từ bục giảng để cả phòng dừng bút nhìn chằm chằm vào Hoa.',
        isCorrect: false,
        reasonVi: 'Sai: Làm cả phòng mất tập trung và bêu xấu học sinh công khai.',
      },
      {
        letter: 'C',
        textEn: 'Gently place a spare folder or privacy divider between the desks, or quietly adjust seating spacing if needed.',
        textVi: 'Nhẹ nhàng đặt một bìa hồ sơ/vách ngăn nhỏ giữa hai bàn, hoặc điều chỉnh khoảng cách chỗ ngồi thật êm.',
        isCorrect: true,
        reasonVi: 'Đúng: Giải pháp phòng ngừa vật lý nhẹ nhàng, không đối đầu và bảo vệ sự tập trung của phòng thi.',
      },
      {
        letter: 'D',
        textEn: 'Confiscate both students’ papers immediately and send them to the principal’s office without warning.',
        textVi: 'Thu ngay bài của cả hai học sinh và đuổi lên phòng hiệu trưởng không cần nhắc trước.',
        isCorrect: false,
        reasonVi: 'Sai: Phản ứng quá mức và xử phạt luôn cả bạn ngồi bên cạnh chưa chắc có lỗi.',
      },
      {
        letter: 'E',
        textEn: 'Make subtle eye contact and whisper the calm reminder softly beside her desk so neighboring students stay focused.',
        textVi: 'Giao tiếp ánh mắt nhẹ và nói nhỏ lời nhắc bên bàn của em để các bạn xung quanh vẫn tập trung làm bài.',
        isCorrect: true,
        reasonVi: 'Đúng: Khớp hoàn toàn với câu Saying nhẹ nhàng và mục tiêu bảo vệ không khí phòng thi.',
      },
      {
        letter: 'F',
        textEn: 'Ignore the glancing completely and wait until grading to cross out her whole test.',
        textVi: 'Làm ngơ hoàn toàn rồi đợi lúc chấm bài mới gạch bỏ toàn bộ bài thi của em.',
        isCorrect: false,
        reasonVi: 'Sai: Không ngăn chặn hành vi kịp thời, bỏ lỡ cơ hội uốn nắn ngay tại chỗ.',
      },
    ],
    summaryExplanationVi:
      'Ba hành động A, C, E sử dụng kiểm soát khoảng cách, rào chắn nhẹ nhàng và nhắc nhỏ tại chỗ — khớp hoàn toàn với câu Saying và Goal giữ yên phòng thi.',
    notableVocab: [
      { word: 'proctor', ipa: '/ˈprɒktə(r)/', meaningVi: 'coi thi, giám sát kiểm tra' },
      { word: 'proximity control', ipa: '/prɒkˈsɪməti kənˈtrəʊl/', meaningVi: 'kiểm soát hành vi bằng khoảng cách di chuyển gần' },
    ],
  },
  {
    id: 'mcq-t3-07',
    code: 'T3-07',
    topic: 'Tardiness',
    promptEn:
      'A student arrives seven minutes late for the third time this week, out of breath and looking stressed as the warm-up wraps up.',
    promptVi:
      'Một học sinh đi muộn bảy phút lần thứ ba trong tuần, thở dốc và tỏ ra căng thẳng khi phần khởi động sắp kết thúc.',
    missingPart: 'action',
    givenActionOrSayingEn:
      'Saying: "Come on in quietly and join pair two for the main task. Please stay for two minutes after class so we can figure out what is making mornings tough."',
    givenGoalEn:
      'Goal: To integrate the latecomer smoothly into the lesson while addressing the recurring tardiness pattern constructively.',
    requiredCount: 2,
    options: [
      {
        letter: 'A',
        textEn: 'Wave the student calmly to a nearby open seat, hand them the task slip discreetly, and hold a supportive two-minute chat after class.',
        textVi: 'Ra hiệu nhẹ nhàng cho em vào chỗ trống gần đó, đưa phiếu nhiệm vụ kín đáo và trò chuyện hỗ trợ 2 phút sau giờ.',
        isCorrect: true,
        reasonVi: 'Đúng: Vừa đưa học sinh vào bài học êm thấm, vừa tìm hiểu nguyên nhân gốc rễ lặp lại sau giờ.',
      },
      {
        letter: 'B',
        textEn: 'Spend five minutes lecturing the student in front of the whole class about laziness and bad habits.',
        textVi: 'Dành 5 phút rao giảng trước cả lớp về tính lười biếng và thói quen xấu của em.',
        isCorrect: false,
        reasonVi: 'Sai: Làm mất thời gian chung của cả lớp và làm học sinh càng thêm căng thẳng, mặc cảm.',
      },
      {
        letter: 'C',
        textEn: 'Motion silently toward a seat near the entrance without halting the transition, and note to check in privately at the bell.',
        textVi: 'Ra hiệu im lặng về phía ghế gần cửa mà không làm ngắt nhịp chuyển hoạt động, ghi chú trao đổi riêng cuối giờ.',
        isCorrect: true,
        reasonVi: 'Đúng: Khớp chính xác với lời thoại mời vào lớp êm và hẹn trao đổi giải quyết vấn đề buổi sáng.',
      },
      {
        letter: 'D',
        textEn: 'Refuse to give the student a handout so they cannot participate in the main activity at all.',
        textVi: 'Từ chối phát phiếu bài để em không thể tham gia hoạt động chính.',
        isCorrect: false,
        reasonVi: 'Sai: Cố tình loại trừ học sinh khỏi bài học chính.',
      },
      {
        letter: 'E',
        textEn: 'Make the student do ten push-ups in front of the board before sitting down.',
        textVi: 'Bắt học sinh chống đẩy mười cái trước bảng rồi mới được ngồi.',
        isCorrect: false,
        reasonVi: 'Sai: Hình phạt thể chất phản giáo dục.',
      },
      {
        letter: 'F',
        textEn: 'Never mention the repeated lateness again so the student keeps arriving late every week.',
        textVi: 'Không bao giờ nhắc tới việc đi muộn lặp lại nữa để em tiếp tục muộn mỗi tuần.',
        isCorrect: false,
        reasonVi: 'Sai: Thiếu bước theo dõi và giải quyết thói quen đi muộn lặp lại.',
      },
    ],
    summaryExplanationVi:
      'A và C đảm bảo cân bằng giữa hòa nhập mượt mà vào tiết học hiện tại và giải quyết có trách nhiệm tình trạng đi muộn lặp lại sau giờ.',
    notableVocab: [
      { word: 'latecomer', ipa: '/ˈleɪtkʌmə(r)/', meaningVi: 'người đến muộn' },
      { word: 'recurring pattern', ipa: '/rɪˈkɜːrɪŋ ˈpætn/', meaningVi: 'tình trạng lặp đi lặp lại' },
    ],
  },
  {
    id: 'mcq-t3-08',
    code: 'T3-08',
    topic: 'Homework',
    promptEn:
      'During peer checking of homework, you realize a student submitted a blank sheet with only their name written at the top.',
    promptVi:
      'Trong lúc kiểm tra chéo bài tập về nhà theo cặp, bạn nhận ra một học sinh nộp tờ giấy trắng chỉ ghi mỗi tên ở đầu trang.',
    missingPart: 'action',
    givenActionOrSayingEn:
      'Saying: "Looks like this sheet stayed blank—let’s pair you up to listen in for now, and stay briefly after class so we can set a realistic catch-up plan."',
    givenGoalEn:
      'Goal: To prevent the student from falling further behind while encouraging accountability through a structured make-up plan.',
    requiredCount: 2,
    options: [
      {
        letter: 'A',
        textEn: 'Hold the blank sheet up for the class to laugh at and ask why they even bothered writing their name.',
        textVi: 'Giơ tờ giấy trắng lên cho cả lớp cười và hỏi sao còn mất công ghi tên làm gì.',
        isCorrect: false,
        reasonVi: 'Sai: Làm nhục học sinh công khai, gây tâm lý chán ghét môn học.',
      },
      {
        letter: 'B',
        textEn: 'Quietly pair the student as an active reviewer with a supportive partner during class, then meet briefly after class to agree on a catch-up deadline.',
        textVi: 'Kín đáo ghép em cùng xem và phản hồi bài với một bạn học phù hợp trên lớp, rồi gặp ngắn sau giờ để thống nhất hạn nộp bù.',
        isCorrect: true,
        reasonVi: 'Đúng: Giữ học sinh tham gia học tập ngay trên lớp và thiết lập kế hoạch nộp bù rõ ràng.',
      },
      {
        letter: 'C',
        textEn: 'Let the student sit idle for the entire review segment while everyone else checks answers.',
        textVi: 'Để học sinh ngồi không suốt phần chữa bài trong khi cả lớp kiểm tra đáp án.',
        isCorrect: false,
        reasonVi: 'Sai: Khiến học sinh tụt lại phía sau thêm, trái với Goal.',
      },
      {
        letter: 'D',
        textEn: 'Discreetly ask the student to observe and take notes alongside a partner for this task, and schedule a short check-in after the bell to set a make-up schedule.',
        textVi: 'Tế nhị đề nghị em quan sát và ghi chú cùng bạn bên cạnh trong hoạt động này, đồng thời hẹn gặp nhanh sau chuông để lên lịch làm bù.',
        isCorrect: true,
        reasonVi: 'Đúng: Khớp chuẩn mực với câu Saying và mục tiêu rèn trách nhiệm qua kế hoạch làm bù.',
      },
      {
        letter: 'E',
        textEn: 'Tell the partner to copy their own answers onto the blank sheet so nobody notices.',
        textVi: 'Bảo bạn cùng cặp chép luôn đáp án sang tờ giấy trắng cho khỏi bị phát hiện.',
        isCorrect: false,
        reasonVi: 'Sai: Tiếp tay cho gian lận, làm mất tính trung thực.',
      },
      {
        letter: 'F',
        textEn: 'Immediately ban the student from the upcoming midterm exam.',
        textVi: 'Cấm thi giữa kỳ học sinh đó ngay lập tức.',
        isCorrect: false,
        reasonVi: 'Sai: Xử phạt vô lý và vượt thẩm quyền sư phạm.',
      },
    ],
    summaryExplanationVi:
      'B và D đều giữ học sinh gắn kết với phần chữa bài thay vì ngồi không, đồng thời chốt trách nhiệm làm bù sau giờ.',
    notableVocab: [
      { word: 'accountability', ipa: '/əˌkaʊntəˈbɪləti/', meaningVi: 'tinh thần tự chịu trách nhiệm' },
      { word: 'catch-up plan', ipa: '/ˈkætʃ ʌp plæn/', meaningVi: 'kế hoạch học bù/nộp bù' },
    ],
  },
  {
    id: 'mcq-t3-09',
    code: 'T3-09',
    topic: 'Disengagement',
    promptEn:
      'A high-achieving student finishes a reading comprehension sheet quickly and begins drawing unrelated cartoons across the back of the handout while peers are still working.',
    promptVi:
      'Một học sinh học lực giỏi làm xong phiếu đọc hiểu rất nhanh rồi bắt đầu vẽ truyện tranh không liên quan lên mặt sau tờ phiếu trong khi các bạn khác vẫn đang làm.',
    missingPart: 'action',
    givenActionOrSayingEn:
      'Saying: "Nice speed on the reading, Linh! Since you still have six minutes, please try the two inference bonus questions or quietly sketch a scene from the story instead."',
    givenGoalEn:
      'Goal: To keep an advanced learner meaningfully engaged without making them feel punished for finishing early.',
    requiredCount: 3,
    options: [
      {
        letter: 'A',
        textEn: 'Walk by calmly, praise her quick focus quietly, and hand her a brief extension card with two deeper inference prompts.',
        textVi: 'Đi qua bàn nhẹ nhàng, khen khẽ tốc độ tập trung của em và đưa thẻ mở rộng gồm hai câu hỏi suy luận sâu hơn.',
        isCorrect: true,
        reasonVi: 'Đúng: Đáp ứng nhu cầu học sinh giỏi bằng nhiệm vụ có chiều sâu thay vì giao thêm bài lặp lại nhàm chán.',
      },
      {
        letter: 'B',
        textEn: 'Snatch the handout away and scold her for wasting school paper with doodles.',
        textVi: 'Giật phắt tờ phiếu và mắng em vì vẽ bậy làm lãng phí giấy của trường.',
        isCorrect: false,
        reasonVi: 'Sai: Tạo cảm giác bị phạt dù em đã hoàn thành xong bài tập đúng hạn.',
      },
      {
        letter: 'C',
        textEn: 'Check that her completed answers are accurate, then invite her to connect her drawing hobby to illustrating a key moment from the text.',
        textVi: 'Kiểm tra nhanh đáp án em đã làm đúng chưa, rồi gợi ý em kết hợp sở thích vẽ để minh họa một chi tiết đắt giá trong bài đọc.',
        isCorrect: true,
        reasonVi: 'Đúng: Cá nhân hóa tích cực, chuyển hóa sở thích cá nhân thành sản phẩm gắn với nội dung đọc hiểu.',
      },
      {
        letter: 'D',
        textEn: 'Force her to copy the entire reading passage three times into her notebook to keep her busy.',
        textVi: 'Bắt em chép phạt lại toàn bộ bài đọc ba lần vào vở cho khỏi rảnh.',
        isCorrect: false,
        reasonVi: 'Sai: Giao việc máy móc mang tính trừng phạt, dễ làm học sinh giỏi cố tình làm chậm lại lần sau.',
      },
      {
        letter: 'E',
        textEn: 'Direct her gently to the classroom early-finisher corner or offer an optional creative response prompt related to the reading theme.',
        textVi: 'Hướng dẫn nhẹ em tới góc bài mở rộng cho người xong sớm hoặc gợi ý câu hỏi phản hồi sáng tạo gắn với chủ đề bài đọc.',
        isCorrect: true,
        reasonVi: 'Đúng: Tận dụng quy trình sư phạm chuyên nghiệp dành cho học sinh xong sớm.',
      },
      {
        letter: 'F',
        textEn: 'Announce loudly that Linh is finished so the rest of the class feels pressured to rush.',
        textVi: 'Thông báo to rằng Linh làm xong rồi để cả lớp sốt ruột làm ẩu theo.',
        isCorrect: false,
        reasonVi: 'Sai: Gây áp lực không cần thiết lên các bạn làm bài tốc độ bình thường.',
      },
    ],
    summaryExplanationVi:
      'Ba lựa chọn A, C, E đều công nhận nỗ lực của học sinh xong sớm và mở rộng chiều sâu tư duy hoặc sáng tạo gắn với bài đọc.',
    notableVocab: [
      { word: 'inference', ipa: '/ˈɪnfərəns/', meaningVi: 'sự suy luận từ ngữ cảnh' },
      { word: 'early finisher', ipa: '/ˈɜːli ˈfɪnɪʃə(r)/', meaningVi: 'học sinh hoàn thành bài sớm' },
    ],
  },
  {
    id: 'mcq-t3-10',
    code: 'T3-10',
    topic: 'Disruption',
    promptEn:
      'A student accidentally drops a heavy metal water bottle during a quiet writing task, and several classmates start laughing loudly and losing focus.',
    promptVi:
      'Một học sinh vô tình làm rơi bình nước kim loại nặng giữa giờ viết yên tĩnh, khiến nhiều bạn xung quanh bật cười ầm ĩ và mất tập trung.',
    missingPart: 'action',
    givenActionOrSayingEn:
      'Saying: "No worries, it happens! Let’s pick it up calmly and bring our focus right back to paragraph two—you have four minutes left."',
    givenGoalEn:
      'Goal: To normalize an honest accident without blaming the student and guide the whole class smoothly back into focused writing.',
    requiredCount: 3,
    options: [
      {
        letter: 'A',
        textEn: 'Stay relaxed, avoid blaming the student, and give a calm visual cue or brief countdown to reset the quiet writing routine.',
        textVi: 'Giữ thái độ thư giãn, không trách mắng học sinh và ra hiệu bằng mắt/tay hoặc đếm nhẹ để đưa lớp về trạng thái viết yên tĩnh.',
        isCorrect: true,
        reasonVi: 'Đúng: Không thổi phồng tai nạn vô ý và nhanh chóng tái lập nề nếp tập trung.',
      },
      {
        letter: 'B',
        textEn: 'Ban water bottles permanently from the classroom and confiscate the bottle for a week.',
        textVi: 'Cấm vĩnh viễn việc mang bình nước vào lớp và tịch thu bình một tuần.',
        isCorrect: false,
        reasonVi: 'Sai: Phản ứng thái quá trước một sự cố vô tình.',
      },
      {
        letter: 'C',
        textEn: 'Nod reassuringly so the student does not feel embarrassed, then quietly redirect nearby laughing students back to their drafts.',
        textVi: 'Gật đầu trấn an để học sinh làm rơi bình không ngượng ngùng, rồi ra hiệu nhẹ cho các bạn đang cười quay lại bài viết.',
        isCorrect: true,
        reasonVi: 'Đúng: Vừa bảo vệ tâm lý cho học sinh gặp sự cố, vừa dứt điểm tiếng cười lan truyền.',
      },
      {
        letter: 'D',
        textEn: 'Yell at the student for being clumsy and deduct behavior points from the whole row.',
        textVi: 'Quát mắng học sinh hậu đậu và trừ điểm thi đua cả dãy bàn.',
        isCorrect: false,
        reasonVi: 'Sai: Đổ lỗi và trừng phạt tập thể vì tai nạn không cố ý.',
      },
      {
        letter: 'E',
        textEn: 'Move smoothly around the room checking on writers’ second paragraphs so the attention shifts back to writing immediately.',
        textVi: 'Di chuyển nhẹ quanh lớp quan sát đoạn viết thứ hai của học sinh để sự chú ý lập tức quay về bài viết.',
        isCorrect: true,
        reasonVi: 'Đúng: Dùng hoạt động giám sát tích cực để chuyển hướng tâm điểm khỏi sự cố.',
      },
      {
        letter: 'F',
        textEn: 'Join in laughing for three minutes and forget the remaining writing time.',
        textVi: 'Cười hùa theo suốt ba phút rồi bỏ luôn thời gian viết còn lại.',
        isCorrect: false,
        reasonVi: 'Sai: Làm trôi mất thời lượng viết tập trung của tiết học.',
      },
    ],
    summaryExplanationVi:
      'A, C và E đều bình tĩnh hóa giải tai nạn vô ý và nhanh chóng chuyển hướng cả lớp trở lại nhiệm vụ viết.',
    notableVocab: [
      { word: 'normalize', ipa: '/ˈnɔːməlaɪz/', meaningVi: 'bình thường hóa (sự cố nhỏ)' },
      { word: 'reassuringly', ipa: '/ˌriːəˈʃʊərɪŋli/', meaningVi: 'một cách trấn an, khích lệ' },
    ],
  },
];
