/* KoreanFortune — văn bản ngày & tuần (Tiếng Việt). Cấu trúc giống data/ko/daily.js */
(window.KF_TXT = window.KF_TXT || {}).vi = Object.assign((window.KF_TXT || {}).vi || {}, { daily: {
  p1: '{name}, nhật chủ của bạn là {meName}: {meImg}. {meLine} Hôm nay {day}, và với bạn năng lượng này là “{ten}”.',
  me: [
    { name: 'Giáp Mộc (甲木)', img: 'cây lớn vươn thẳng lên trời', line: 'Một khi đã bén rễ, bạn hiếm khi rời chỗ đứng và cứ thế vươn cao.' },
    { name: 'Ất Mộc (乙木)', img: 'dây leo và hoa dại bò lên cả đá', line: 'Bạn mềm mại nhưng không bao giờ gãy, và tìm được lối đi qua mọi khe hở.' },
    { name: 'Bính Hỏa (丙火)', img: 'mặt trời giữa trưa chiếu đều cho mọi người', line: 'Cởi mở và rạng rỡ, bạn sưởi ấm tất cả những ai ở gần.' },
    { name: 'Đinh Hỏa (丁火)', img: 'ngọn đèn soi đường trong bóng tối', line: 'Lặng lẽ nhưng bền bỉ, bạn soi sáng đúng chỗ cần ánh sáng.' },
    { name: 'Mậu Thổ (戊土)', img: 'ngọn núi lớn không lay chuyển', line: 'Bạn được tin cậy nhờ đứng vững, và là chỗ dựa cho nhiều điều.' },
    { name: 'Kỷ Thổ (己土)', img: 'cánh đồng màu mỡ đón hạt giống và nuôi lớn', line: 'Bạn chăm chút những gì được giao và trả lại bằng trái ngọt.' },
    { name: 'Canh Kim (庚金)', img: 'sắt càng nung càng cứng', line: 'Quyết đoán và trung thành, bạn bước ra khỏi mọi thử thách mạnh mẽ hơn.' },
    { name: 'Tân Kim (辛金)', img: 'viên ngọc càng mài càng sáng', line: 'Tinh tế và chỉn chu, bạn sáng hơn sau mỗi lần mài giũa.' },
    { name: 'Nhâm Thủy (壬水)', img: 'dòng sông lớn chảy ra biển', line: 'Suy nghĩ sâu rộng, bạn vòng qua mọi trở ngại và vẫn tới nơi.' },
    { name: 'Quý Thủy (癸水)', img: 'mưa phùn và suối trong thấm đẫm đất', line: 'Bạn thấm vào lặng lẽ và mang sự sống cho mọi thứ quanh mình.' }
  ],
  day: [
    'một cây lớn (甲) đến đứng cạnh bạn', 'một dây leo (乙) lặng lẽ vươn về phía bạn', 'mặt trời giữa trưa (丙) rực nắng', 'một ngọn đèn (丁) được thắp lên',
    'một ngọn núi lớn (戊) đứng trước mặt bạn', 'một cánh đồng rộng (己) mở ra', 'một cơn gió sắt (庚) thổi mạnh', 'một viên ngọc (辛) lấp lánh',
    'một dòng nước lớn (壬) tràn về', 'một cơn mưa mong đợi (癸) rơi xuống'
  ],
  tenImg: ['người bạn sánh vai bước cùng', 'đối thủ đòi chia phần của bạn', 'tài năng nở ra từ bên trong — và đồ ăn ngon', 'lời nói và sức hút không chịu im lặng',
    'món lộc đến bất ngờ', 'đồng tiền chân chính trả lại đúng công sức', 'gánh nặng bỗng đặt lên vai', 'trách nhiệm và danh tiếng giúp bạn đứng thẳng',
    'tia cảm hứng và ý tưởng riêng', 'sự giúp đỡ và bài học bao bọc lấy bạn'],
  head: [
    ['Gặp người đồng điệu, sức mạnh nhân đôi', 'Nửa phía bạn, nửa phía họ', 'Khăng khăng theo ý mình, bạn sẽ đơn độc'],
    ['Cạnh tranh giúp bạn lớn lên', 'Phân rõ cái chia và cái giữ', 'Tiền và người dễ tuột khỏi tay'],
    ['Điều tốt nở trên đầu ngón tay', 'Thong thả và tận hưởng ngày hôm nay', 'Thoải mái dễ hóa lười biếng'],
    ['Lời giữ lâu cuối cùng cũng tuôn ra', 'Giữ sự dí dỏm, bỏ câu cuối', 'Một câu nói có thể quay lại như mũi tên'],
    ['Cơ hội bất ngờ gõ cửa', 'Ra bao nhiêu thì vào bấy nhiêu', 'Chuyện tiền lớn hãy nghĩ hai lần'],
    ['Công sức được đền đáp xứng đáng', 'Tiền nhỏ dần tích lại', 'Hôm nay tiết kiệm chính là kiếm tiền'],
    ['Gánh lấy gánh nặng, bạn lớn thêm chút nữa', 'Việc quá nhiều khiến bạn hụt hơi', 'Cố quá, cơ thể sẽ lên tiếng trước'],
    ['Tên tuổi lên cao, niềm tin tăng thêm', 'Giữ đúng nguyên tắc thì mọi việc ổn', 'Giữ thể diện có thể khiến bạn thiệt'],
    ['Một tia sáng suốt mở lối', 'Bạn cần thời gian riêng', 'Nghĩ nhiều, làm ít'],
    ['Có bàn tay giúp đỡ chìa ra', 'Ngày tốt để học và nghỉ ngơi', 'Dựa dẫm quá sẽ giậm chân tại chỗ']
  ],
  story: [
    ['Hôm nay một năng lượng giống hệt bạn đứng bên cạnh. Sẽ xuất hiện người có thể cùng gánh điều quá nặng khi một mình — hãy nhờ việc mà bạn còn ngại. Bắt tay với người cùng mục tiêu, mọi việc sẽ nhanh gấp đôi.',
     'Năng lượng giống bạn giúp bạn vững vàng, nhưng cũng làm bạn bướng hơn. Nếu va chạm với đồng nghiệp, hãy chia việc thay vì cố thắng cuộc tranh luận.',
     'Hôm nay năng lượng của chính bạn quá nhiều, khiến bạn thấy chỉ mình đúng. Càng khăng khăng, người khác càng lùi xa — hôm nay thử làm theo cách của người khác một lần.'],
    ['Năng lượng của đối thủ đến. Thấy ai đó vượt lên lại thổi bùng ngọn lửa trong bạn, {name}. So sánh ngắn thôi, hành động lâu dài — sự quyết tâm hôm nay sẽ thành kết quả tháng sau.',
     'Nhiều bàn tay chìa ra từ khắp nơi xin phần. Cho hết thì chẳng còn gì; từ chối hết thì mất người. Hãy chọn một người bạn thật sự phải giúp.',
     'Hôm nay tiền và người dễ tuột khỏi tay. Bảo lãnh, cho vay, mua sắm bốc đồng — bất cứ điều gì nghe như “bây giờ hoặc không bao giờ”, hãy để nó chờ thêm một ngày.'],
    ['Hôm nay tài năng nở rộ trong bạn. Làm đồ, nấu ăn, viết lách, dạy học — chạm vào việc gì cũng thành. Đồ ăn ngon cũng đến, hãy chia sẻ bữa ăn với người bạn quý.',
     'Không cần vội. Làm điều mình thích một cách chậm rãi như đang thưởng thức, kết quả sẽ tự đến. Ăn ngon và nghỉ ngơi đầy đủ cũng là việc của hôm nay.',
     'Thư thả là tốt, nhưng thư thả dễ thành trì hoãn. Hãy chọn một việc phải xong hôm nay và làm cho xong.'],
    ['Những lời giữ lâu hôm nay được nói ra rõ ràng. Thuyết trình, đàm phán, đề xuất — mọi lời nói đều có trọng lượng. Khen hào phóng, chê nhẹ nhàng, bạn sẽ được vỗ tay.',
     'Bạn dí dỏm sắc sảo, nhưng ham muốn nói câu cuối cũng sắc như vậy. Nói điều cần nói rồi nuốt câu cuối lại — chính câu đó giữ vận may hôm nay.',
     'Hôm nay lời nén giữ có thể bật ra gay gắt, nhất là trước cấp trên. Hãy ghi điều khó chịu ra giấy và đọc lại vào ngày mai.'],
    ['Hôm nay cơ hội bất ngờ gõ cửa. Một cuộc gọi từ nơi không ngờ, hoặc món đồ cất lâu cuối cùng cũng có giá. Không cần làm lớn — chỉ cần mở cửa và lắng nghe.',
     'Hôm nay đường tiền mở cả hai chiều. Hãy để riêng ngay một nửa số tiền vào để cơ hội hôm nay được lâu dài.',
     'Hôm nay những con số lớn nghe thật ngọt. Càng nghe “chắc chắn” càng phải kiểm tra kỹ. Hôm nay là để giữ, không phải để kiếm.'],
    ['Hôm nay trả lại đúng những gì bạn đã bỏ ra. Ngày tốt để đòi khoản còn nợ hoặc làm việc với người trả giá công bằng. Hôm nay hãy làm rõ hóa đơn và lời hứa.',
     'Không phải lộc lớn, mà là tiền nhỏ tích dần. Mở sổ chi tiêu ra một lần, có thể bạn thấy dư địa không ngờ.',
     'Hôm nay tiết kiệm chính là kiếm tiền. Chi tiêu nhỏ cộng lại thành lỗ lớn — chỉ mua thứ cần, phần còn lại cứ để trong giỏ hàng.'],
    ['Hôm nay một gánh nặng đặt lên vai bạn. Lúc đầu thấy quá sức, nhưng gánh đến cùng thì bạn trưởng thành. Đừng gánh một mình hết — nhờ giúp cũng là một kỹ năng.',
     'Việc chất đống khiến bạn hụt hơi. Tách việc gấp khỏi việc quan trọng và dồn sức vào một việc quan trọng. Phần còn lại để mai cũng được.',
     'Cố quá thì cơ thể sẽ là thứ cảnh báo bạn đầu tiên. Ngủ sớm giữ vận mai tốt hơn thức khuya. Lái xe và lên cầu thang từ tốn.'],
    ['Năng lượng giúp bạn đứng thẳng đã đến. Cấp trên có thể giao việc quan trọng, hoặc tên bạn được nhắc tới theo hướng tốt. Làm đúng nguyên tắc, đó sẽ thành danh tiếng của bạn.',
     'Giữ quy tắc và lời hứa thì ngày trôi qua êm ả. Giấy tờ, hạn chót, đúng giờ — hôm nay lời hứa nhỏ trông thật lớn.',
     'Hôm nay cố giữ thể diện có thể khiến bạn thiệt. Nói “tôi không làm được” hay “tôi không biết” mới là lựa chọn can đảm hơn.'],
    ['Hôm nay một tia sáng suốt mở lối. Bạn thấy điều người khác bỏ qua, {name}. Ghi lại mọi ý tưởng ngay lập tức — một dòng ghi chú hôm nay có thể thành điều lớn.',
     'Hôm nay bạn cần thời gian riêng. Một cuốn sách yên tĩnh hay một buổi dạo bộ nạp lại năng lượng hơn chốn đông người.',
     'Nghĩ nhiều mà tay đứng yên. Khi nỗi lo kéo dài, hãy làm một việc nhỏ xíu trước — vận động giúp đầu óc sáng ra.'],
    ['Hôm nay sự giúp đỡ bao bọc bạn đã đến. Người quan tâm bạn — người thầy, đàn anh, cha mẹ — chìa tay ra. Vận may theo người chịu học và chịu hỏi, hãy hỏi điều bạn còn băn khoăn.',
     'Ngày tốt để học và nghỉ ngơi. Bắt đầu điều mới hoặc học tiếp phần bỏ dở sẽ giúp bạn vững chân.',
     'Sự giúp đỡ ở gần nên dễ dựa dẫm. Chờ người khác làm thì bạn sẽ đứng yên — hãy tự tay mang sự giúp đỡ hôm nay đi xa hơn.']
  ],
  branch: {
    hap: 'Bên dưới bề mặt, năng lượng hôm nay cũng nắm tay bạn. Chuyện giữa người với người trôi chảy — ngày tốt để làm lành hoặc nhờ vả.',
    chung: 'Tuy nhiên bên dưới bề mặt, năng lượng hôm nay va thẳng vào chỗ đứng của bạn. Chuyển nhà, ký kết hay quyết định lớn nên dời lại vài ngày, và đi đường thong thả.',
    dohwa: 'Năng lượng thu hút “hoa đào” cũng đến. Bạn nổi bật hơn thường lệ và lời nói có duyên — ngày tốt để gặp gỡ.',
    plain: 'Năng lượng của đất trôi lặng lẽ, hãy tập trung vào điều trời mang đến hôm nay.'
  },
  doo: [
    ['Chủ động liên hệ người sắp làm việc cùng', 'Phân vai trong việc chung', 'Tập thể dục hoặc đi dạo cùng ai đó'],
    ['Học một điều hay từ đối thủ', 'Ghi phần của mình ra giấy', 'Xả quyết tâm bằng vận động'],
    ['Làm một thứ bằng tay', 'Ăn bữa ngon với người mình quý', 'Dạy ai đó điều mình giỏi'],
    ['Đưa ra đề xuất bạn đã giữ lâu', 'Tập lại bài thuyết trình hoặc phỏng vấn thêm một lần', 'Giải tỏa cảm xúc bằng hát, viết hoặc vẽ'],
    ['Lắng nghe một lời đề nghị mới', 'Bán món đồ không còn dùng', 'Để riêng một nửa số tiền vào'],
    ['Gửi báo giá hoặc hóa đơn còn chậm', 'Mở sổ chi tiêu ra một lần', 'Nhắc khéo khoản còn nợ'],
    ['Làm xong việc nặng nhất trước', 'Nhắn tin nhờ giúp đỡ', 'Đi ngủ sớm'],
    ['Đúng hạn chót', 'Báo cáo ngắn với cấp trên', 'Kiểm tra giấy tờ hai lần'],
    ['Ghi ý tưởng ngay khi nảy ra', 'Đi dạo một mình', 'Đọc một bài thuộc lĩnh vực mới'],
    ['Hỏi đàn anh điều mình băn khoăn', 'Học ít nhất 30 phút', 'Gọi điện cho cha mẹ']
  ],
  dont: [
    ['Khăng khăng theo cách mình', 'Ôm hết việc một mình', 'Tranh hơn thua'],
    ['Bảo lãnh hoặc cho vay tiền', 'Mua sắm bốc đồng', 'So sánh rồi vội vàng'],
    ['Để việc hôm nay sang mai', 'Ăn uống quá đà', 'Chỉ chọn việc dễ'],
    ['Cãi cấp trên ngay tại chỗ', 'Tin nhắn cảm xúc trong nhóm chat', 'Truyền tin đồn'],
    ['Đầu tư “chắc ăn”', 'Tiêu một khoản lớn một lúc', 'Lên kế hoạch khi đang hưng phấn'],
    ['Bỏ qua khoản chi nhỏ', 'Mập mờ chuyện tiền', 'Mắc bẫy “miễn phí”'],
    ['Thức khuya cố làm', 'Lái xe vội vàng', 'Nhận lời mọi yêu cầu'],
    ['Cố quá sức vì sĩ diện', 'Lách luật', 'Đổ lỗi cho người khác'],
    ['Nghĩ mà không bắt tay làm', 'Tự kết luận một mình', 'Lo lắng cả đêm'],
    ['Chờ người khác làm', 'Quên ơn người đã giúp', 'Chỉ dựa vào người dễ dãi']
  ],
  slot: ['Tốt khi có bạn bè', 'Sức cho thử thách', 'Tay nghề tỏa sáng', 'Lời nói trôi chảy', 'Tin bất ngờ', 'Tốt để bàn chuyện tiền', 'Bận mà hiệu quả', 'Tốt cho báo cáo & hứa hẹn', 'Tốt để sắp xếp suy nghĩ', 'Có người giúp'],
  slotName: ['Sáng', 'Chiều', 'Tối'],
  area: {
    money: ['Năng lượng giống bạn hôm nay đặt con người trước tiền bạc. Tiền cùng kiếm và cùng chia lớn hơn tiền kiếm một mình.',
      'Có năng lượng cạnh tranh xen vào. Thống nhất trước chi phí chung hay chia đôi để tránh rắc rối về sau.',
      'Tài năng của bạn hôm nay hóa thành tiền. Hãy định giá cho những gì bạn làm và bạn biết.',
      'Cách nói chuyện của bạn mang tiền về. Tốt cho đàm phán và bán hàng — nhưng hãy ghi lời hứa ra giấy, đừng chỉ nói miệng.',
      'Hôm nay tiền và cơ hội bất ngờ chuyển động. Vào nhiều thì ra nhiều, nên hãy chia ngay.',
      'Tiền chân chính vào một cách chân chính. Ngày tốt nhất để nhận lương, thanh toán và đòi nợ.',
      'Bận đến mức không nghĩ được chuyện tiền. Nhưng điều bạn chịu đựng hôm nay sẽ quay lại thành thu nhập tháng sau.',
      'Chức vị và danh tiếng mang tiền về. Tin vui trong chuyện chính thức như thăng chức, đánh giá, hợp đồng.',
      'Ý tưởng chạy trước tiền bạc. Không phải ngày để kiếm, nhưng có thể nảy ra cách kiếm mới.',
      'Tiền có thể đến cùng sự giúp đỡ. Lời khuyên của cha mẹ hay người đi trước giữ tiền cho bạn.'],
    work: ['Bạn làm việc nhịp nhàng với đồng nghiệp — việc chung tăng tốc.', 'Tay nghề bạn lộ ra qua cạnh tranh. Hãy đi trước một bước.', 'Niềm vui hiện ra trong công việc. Làm và sửa đều đặc biệt suôn sẻ.', 'Ngày tốt để đưa ý tưởng mới — chỉ đừng chê cách cũ.', 'Nhiều việc đến cùng lúc. Sắp xếp theo lợi ích.', 'Sự tỉ mỉ của bạn được ghi nhận. Số liệu và giấy tờ trôi chảy.', 'Hôm nay áp lực lớn. Giữ đúng hạn — xong quan trọng hơn hoàn hảo.', 'Bạn được giao vai trò có trách nhiệm. Làm đúng nguyên tắc, danh tiếng sẽ lên.', 'Tốt cho lập kế hoạch và thiết kế. Bạn thấy con đường người khác bỏ lỡ.', 'Ngày để học và luyện tập. Làm theo cách của người đi trước, lỗi sẽ giảm.'],
    people: ['Bạn gần gũi hơn với người cùng mục tiêu.', 'Có sự cạnh tranh ngầm giữa mọi người. Làm rõ phần mình, quan hệ sẽ trong sáng.', 'Sự ấm áp lớn dần qua bữa ăn chung và tiếng cười.', 'Hôm nay một lời nói có thể được hay mất một người.', 'Có người mới bước vào đời bạn. Đừng vội phán xét qua ấn tượng đầu.', 'Lời hứa với người đáng tin sẽ được giữ trọn.', 'Mọi người có thể làm bạn mệt. Một lời từ chối lịch sự cũng không sao.', 'Quan hệ với cấp trên tốt lên.', 'Bạn muốn ở một mình. Nếu sẽ trả lời muộn, hãy báo trước.', 'Người quan tâm bạn ở rất gần. Đừng giữ lời cảm ơn trong lòng.'],
    love: ['Sự thoải mái như bạn bè khiến tình yêu lớn lên hôm nay.', 'Một chút ganh đua có thể len vào chuyện tình. Hãy buông sự so sánh.', 'Trái tim mềm lại bên bữa ăn ngon cùng nhau.', 'Ngày tốt để chia sẻ cảm xúc thật — chỉ cần than phiền ngắn gọn.', 'Một mối duyên mới nhẹ nhàng đến.', 'Mối quan hệ lâu dài thêm bền chặt.', 'Kỳ vọng của người ấy có thể nặng nề. Tạm dừng một chút cũng được.', 'Ngày tốt để nói chuyện nghiêm túc.', 'Mải chìm trong suy nghĩ, bạn có thể khiến người ấy thấy xa cách.', 'Hôm nay bạn được chăm sóc. Hãy đáp lại thật ấm áp.'],
    health: ['Hôm nay tập thể dục cùng người khác hợp với bạn.', 'Quyết tâm dễ khiến bạn quá sức. Tập 80% so với thường lệ.', 'Cảm giác thèm ăn trở lại. Chỉ đừng ăn quá nhiều.', 'Nói nhiều làm khô cổ và cạn sức. Hãy uống nước thường xuyên.', 'Di chuyển nhiều khiến mệt mỏi tích tụ.', 'Ăn đúng bữa giữ gìn cơ thể hôm nay.', 'Căng thẳng làm vai và bụng cứng lại. Hãy giãn cơ.', 'Nhịp sinh hoạt bảo vệ bạn. Ngủ và dậy đúng giờ quen.', 'Đầu óc bận rộn khiến giấc ngủ chập chờn. Tránh màn hình trước khi ngủ.', 'Nghỉ ngơi đủ, năng lượng sẽ đầy trở lại.']
  },
  areaBand: {
    money: ['Hôm nay năng lượng tiền bạc hào phóng.', 'Năng lượng tiền bạc như thường lệ.', 'Hôm nay ai tiêu ít hơn người đó thắng.'],
    work: ['Công việc trôi chảy không vướng mắc.', 'Một ngày bình thường êm ả.', 'Hôm nay chỉ cần xong mà không sai sót là đủ.'],
    people: ['Vận nhân duyên tươi sáng.', 'Các mối quan hệ yên ổn.', 'Giữ lời nói, sẽ không có hiểu lầm.'],
    love: ['Trái tim dễ kết nối.', 'Một ngày dịu dàng.', 'Để những tổn thương sang ngày mai, đừng là hôm nay.'],
    health: ['Cơ thể bạn nhẹ nhõm.', 'Chăm sóc bản thân như thường lệ.', 'Hôm nay nghỉ ngơi là liều thuốc tốt nhất.']
  },
  areaName: { money: 'Tiền bạc', work: 'Công việc', people: 'Quan hệ', love: 'Tình yêu', health: 'Sức khỏe', total: 'Tổng' },
  colorName: { green: 'Xanh lá', teal: 'Xanh ngọc', red: 'Đỏ', purple: 'Tím', yellow: 'Vàng', beige: 'Be', white: 'Trắng', silver: 'Bạc', navy: 'Xanh đậm', black: 'Đen' },
  dirName: { E: 'Đông', S: 'Nam', C: 'Trung tâm · gần nhà', W: 'Tây', N: 'Bắc' },
  elName: ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'],
  week: {
    best: 'Ngày tốt nhất tuần này là {wd}: “{head}”. Hãy dồn các cuộc hẹn và quyết định quan trọng vào ngày đó.',
    worst: '{wd} là “{head}”, nên tránh bước đi lớn và chăm sóc bản thân.',
    flat: 'Tuần này trôi đều, không lên xuống lớn. Mỗi ngày xây một chút chính là vận may của tuần này.'
  },
  wd: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'],
  note: 'Cách giải mới của KoreanFortune trên khung Saju truyền thống Hàn Quốc. Hãy xem như một kim chỉ nam vui vẻ, và tự mình quyết định những việc quan trọng.'
}});

/* 풀이 보강 (2026-12) — 하루 이야기와 분야별 한마디 덧붙이기 */
(function (d, add) {
  if (!d || d._plus) return; d._plus = 1;
  d.story.forEach(function (row, t) { row.forEach(function (s, b) { row[b] = s + " " + add.story[t][b]; }); });
  Object.keys(add.area).forEach(function (a) { if (d.area[a]) d.area[a] = d.area[a].map(function (s, t) { return s + " " + add.area[a][t]; }); });
})(((window.KF_TXT || {})["vi"] || {}).daily, {
 "story": [
  [
   "Buổi chiều nhớ nói lời cảm ơn những người đã cùng làm. Bàn tay nắm hôm nay có thể thành mối duyên lâu dài.",
   "Trong cuộc họp, nói ý mình một lần rồi hãy nghe người khác đến cùng. Một lần chờ ấy giúp bạn có thêm đồng minh.",
   "Buổi tối, hãy gửi một lời hỏi thăm ngắn cho người đã va chạm hôm nay. Lòng đã cứng sẽ mềm lại dễ hơn bạn nghĩ."
  ],
  [
   "Học một điểm mạnh của đối thủ và biến thành của mình, thì sự kích thích hôm nay sẽ thành thực lực.",
   "Nếu có người nhờ vả, hãy định trước giới hạn của hôm nay. Ranh giới càng rõ, quan hệ càng bền.",
   "Hôm nay chỉ mang theo tiền và thẻ vừa đủ cần dùng cũng là cách hay."
  ],
  [
   "Hãy cho ai đó xem thứ bạn làm ra hôm nay, lời khen và cơ hội bất ngờ sẽ đến.",
   "Chỉ cần thưởng thức chậm rãi một món mình thích, khí lực đã lên rõ rệt.",
   "Chia việc thành từng phần nhỏ và chỉ làm xong phần đầu. Khi đã quen tay, phần còn lại tự khắc theo."
  ],
  [
   "Ghi lại ý tưởng và câu chữ nảy ra hôm nay — sau này sẽ thành hạt giống cho kế hoạch hay bài viết hay.",
   "Đọc to tin nhắn, email một lần trước khi gửi. Giọng văn mềm lại, hiểu lầm giảm đi.",
   "Lúc nổi nóng, hãy uống một cốc nước và đếm đến mười. Hôm nay khoảng lặng ngắn ấy là trí tuệ lớn nhất."
  ],
  [
   "Lưu kỹ liên lạc của người mới quen. Duyên hôm nay có thể quay lại thành cơ hội lớn vài tháng sau.",
   "Buổi tối hãy rà lại một lần tiền đã tiêu hôm nay. Thấy chỗ rò, tháng sau sẽ nhẹ hơn nhiều.",
   "Có ai rủ đầu tư hay giao dịch, đừng trả lời ngay — hãy hỏi một người tin cậy trước."
  ],
  [
   "Nếu có khoản cần thu, hôm nay hãy nhẹ nhàng nhắc. Đòi hỏi chính đáng hôm nay dễ được chấp nhận.",
   "Ngày tốt để rà lại các khoản chi bị quên như trừ tiền tự động, gói đăng ký.",
   "Tiền tiết kiệm được hôm nay hãy để riêng. Một ống heo nhỏ cũng làm lòng vững."
  ],
  [
   "Làm xong việc khó, hãy tự thưởng một chút. Sức đã gắng sẽ thành sức vượt dốc tiếp theo.",
   "Gạch khỏi danh sách những việc hôm nay không cần làm. Gánh nhẹ thì lỗi cũng ít.",
   "Bắt đầu ngày bằng vài động tác giãn cơ và một cốc nước ấm, khí nặng nề sẽ dịu đi."
  ],
  [
   "Đừng ôm thành quả một mình, hãy gọi tên người đã cùng làm trước. Điều đó trở lại thành niềm tin lớn hơn.",
   "Trang phục chỉn chu và đúng giờ hôm nay để lại ấn tượng hơn lời nói.",
   "Chọn thực chất hơn sĩ diện là trí tuệ hôm nay. Cần giúp thì cứ mạnh dạn nhờ."
  ],
  [
   "Ý tưởng nảy ra đừng vội làm ngay, để một ngày rồi mài giũa sẽ sáng hơn. Hôm nay là ngày phác thảo.",
   "Dành thời gian ở nơi yên tĩnh với sách hay nhạc yêu thích, hướng đi trong lòng sẽ rõ.",
   "Viết suy nghĩ thành ba dòng và hôm nay chỉ làm một điều. Tay làm thì lo âu bớt."
  ],
  [
   "Được giúp thì hãy cảm ơn ngay trong ngày. Lời cảm ơn nhỏ mời gọi sự giúp đỡ tiếp theo.",
   "Ngày tốt để học điều mới. Hãy bắt đầu hôm nay, dù chỉ một bài giảng ngắn hay một trang sách.",
   "Khi muốn dựa vào người khác, hãy tự làm trước một việc nhỏ. Càng đứng vững, giúp đỡ càng dễ đến."
  ]
 ],
 "area": {
  "money": [
   "Ghi lại tiền chi cho việc chung thì sau này không phật lòng.",
   "Hôm nay sắp xếp việc nhỏ giữ tiền tốt hơn những khoản chi lớn.",
   "Ghi lại một ý tưởng làm thêm hay bán hàng.",
   "Lời hứa tiền bạc bằng miệng hãy lưu lại, dù bằng tin nhắn.",
   "Chuyển ngay một phần tiền vào sang tài khoản khác.",
   "Khoản tiết kiệm đều đặn hôm nay đặc biệt khiến lòng yên.",
   "Kiểm tra thuế và ngày đóng tiền một lần cho yên tâm.",
   "Ngày tốt để tìm các ưu đãi, trợ cấp mình được hưởng.",
   "Chuyện tiền hấp dẫn thì kiểm tra nguồn trước.",
   "Gom sổ sách, giấy tờ về một chỗ sẽ thấy chỗ rò."
  ],
  "work": [
   "Chia việc đang làm một mình cho đồng nghiệp thì nhanh hơn.",
   "Hôm nay hợp tác chứ không cạnh tranh mới làm thành quả lớn.",
   "Ngày tốt để đưa sản phẩm ra trước mọi người.",
   "Ý tưởng mới hãy đề xuất lễ phép với cấp trên.",
   "Gặp gỡ bên ngoài và bán hàng có tin vui.",
   "Làm kỹ việc cơ bản thì niềm tin tích lũy.",
   "Làm việc khó nhất vào buổi sáng.",
   "Giấy tờ, báo cáo chính thức nên hoàn tất hôm nay.",
   "Dành thời gian tìm hiểu, lên kế hoạch thì tuần sau nhẹ.",
   "Hỏi ý kiến người đi trước sẽ thấy đường."
  ],
  "people": [
   "Chủ động liên lạc với một người bạn cũ.",
   "Lời so sánh hôm nay hãy để dành.",
   "Một bữa ăn chung mở lòng nhau.",
   "Khen trước một câu, cuộc trò chuyện sẽ mềm.",
   "Có thể gặp duyên tốt ở một nhóm mới.",
   "Đúng giờ là phép lịch sự lớn nhất hôm nay.",
   "Nhờ vả ngắn gọn, rõ ràng sẽ dễ được nhận lời.",
   "Để lại ấn tượng tốt ở dịp trang trọng.",
   "Hỏi thẳng tránh hiểu lầm tốt hơn đoán.",
   "Ngày dễ được người lớn, cấp trên giúp đỡ."
  ],
  "love": [
   "Cùng nhau tận hưởng sở thích, tình thêm sâu.",
   "Không so sánh nhau là sự tinh tế hôm nay.",
   "Một bữa ngon là một buổi hẹn đẹp.",
   "Nói mềm cuối câu, lòng dễ được hiểu.",
   "Có cuộc gặp xao xuyến nhưng hãy đi chậm.",
   "Giữ lời hứa nhỏ khiến lòng người rung động.",
   "Gác quyết định, hôm nay chỉ xác nhận lòng mình.",
   "Cuộc gặp lịch sự nâng quan hệ lên một bậc.",
   "Đừng đoán, hãy dịu dàng hỏi.",
   "Lắng nghe đến cùng làm niềm tin sâu thêm."
  ],
  "health": [
   "Xả bớt khí lực dư bằng vận động nhẹ.",
   "Để trống lịch và ngủ đủ là thuốc bổ.",
   "Ăn món ấm, dễ tiêu.",
   "Thường xuyên thả lỏng cổ vai.",
   "Uống nước thường xuyên, đừng bỏ bữa.",
   "Ngày tốt để đặt lịch khám.",
   "Bỏ bớt một việc quá sức khỏi lịch.",
   "Cho rượu và ăn khuya nghỉ một ngày.",
   "Đi dạo dưới nắng giúp đầu óc thông thoáng.",
   "Tắm nước ấm cho cơ thể thư giãn."
  ]
 }
});
