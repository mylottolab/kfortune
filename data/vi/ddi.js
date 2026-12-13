/* Vận theo con giáp (Tiếng Việt) */
(window.KF_TXT = window.KF_TXT || {}).vi = Object.assign((window.KF_TXT || {}).vi || {}, {});
window.KF_TXT.vi.ddi = {
  title: 'Vận 12 con giáp', sub: 'Hôm nay và năm nay của mười hai con giáp',
  animals: ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'],
  ui: {
    mine: 'Tuổi của tôi', mineNote: 'Con giáp đổi vào tiết Lập xuân (khoảng 4/2) của năm sinh. Nếu bạn sinh vào tháng 1 hoặc đầu tháng 2, có thể bạn thuộc con giáp của năm trước.',
    todayAll: 'Mười hai con giáp hôm nay', yearAll: 'Mười hai con giáp năm {y}', tapMore: 'Chạm vào con giáp để xem chi tiết',
    nature: 'Tính cách tuổi {a}', good: 'Tuổi hợp', care: 'Tuổi dễ xung khắc', lucky: 'May mắn của tuổi {a}', color: 'Màu', dir: 'Hướng', num: 'Số',
    lockDay: 'Mở khóa để xem lời giải chi tiết hôm nay của tuổi {a} và vận cả năm.',
    lockYear: 'Mở khóa để xem vận năm {y} của tuổi {a}.',
    lockItems: ['Lời giải chi tiết trong ngày của tuổi {a} và việc nên thử', 'Cả năm {y} của tuổi {a}', 'Tam tai · tuổi hợp · màu và hướng may mắn'],
    dayWhy: 'Trụ ngày hôm nay là {gz}. Quan hệ với tuổi {a} ({br}): {rel}',
    yearWhy: 'Năm {y} là năm {gz}, năm {yb}. Quan hệ với tuổi {a} ({br}): {rel}',
    relName: { same: 'cùng tuổi', hap: 'Lục hợp (hút nhau)', samhap: 'Tam hợp (cùng một đội)', chung: 'Xung (đối đầu)', hae: 'Hại (lệch nhau)', plain: 'bình thường' },
    tip: 'Thử làm', yearChart: 'Điểm mười hai con giáp năm {y}', yearsNote: 'Các năm {a}: {list}'
  },
  nature: [
    'Lanh lợi, nhanh nhạy. Không bỏ lỡ cơ hội nhỏ, vun vén khéo, giỏi thu thập thông tin. Hay lo nghĩ, nên tập thả lỏng đôi chút.',
    'Chăm chỉ, kiên trì. Việc đã nhận thì làm đến cùng, tạo niềm tin bằng hành động hơn lời nói. Có lúc bị bảo cứng đầu — thỉnh thoảng hãy mở thêm lối khác.',
    'Dũng cảm, thích dẫn đầu. Giàu chính nghĩa, tỏa sáng khi gánh việc lớn, nhưng tính nóng dễ va chạm. Chậm lại một nhịp sẽ càng lớn hơn.',
    'Mềm mỏng, tinh tế. Ghét tranh cãi, khiến không khí dễ chịu, có óc thẩm mỹ. Lòng mềm dễ ôm nỗi buồn lâu — hãy tập nói thẳng.',
    'Hoài bão lớn, tràn đầy năng lượng. Có sức thu hút, hợp vị trí dẫn dắt. Tự trọng cao nên khó nhờ giúp — hãy học cách cùng nhau đi.',
    'Khôn ngoan, sâu sắc. Bề ngoài lặng lẽ nhưng bên trong tính toán kỹ, đã đặt mục tiêu thì không buông. Khi nghi ngờ nhiều, hãy chia sẻ với người tin cậy.',
    'Hoạt bát, tự do. Hành động nhanh, thích giao du, đi đâu cũng làm sôi nổi. Dễ chán, nếu rèn được sức làm đến cùng sẽ thành công lớn.',
    'Hiền hòa, giàu tình cảm. Hay chăm lo người khác, có năng khiếu nghệ thuật, chọn hòa hơn tranh. Hay chần chừ quyết định — hãy tự quyết từ việc nhỏ.',
    'Lanh trí, đa tài. Học nhanh, nhiều mẹo giải quyết vấn đề. Tài nhiều nên khó ở yên một chỗ; đào sâu một việc sẽ tỏa sáng.',
    'Cẩn thận, siêng năng. Giữ giờ, giữ lời, làm việc chính xác. Tiêu chuẩn cao dễ khắt khe với người khác — đừng tiếc lời khen.',
    'Trọng nghĩa, ngay thẳng. Giữ trọn duyên đã kết, phân minh đúng sai. Khi lo âu, đề phòng nhiều, cứ dựa vào người mình tin.',
    'Rộng lượng, có phúc. Tin người, thích cho đi nên quanh mình đông người. Tốt bụng dễ thiệt — chuyện tiền bạc hãy rõ ràng.'
  ],
  day: {
    same: [
      { h: 'Khí giống mình đến, thêm sức', b: 'Hôm nay có khí cùng tuổi bạn đến, thêm tự tin. Hợp đẩy tới việc đang làm, nhưng dễ cố chấp — hãy nghe người khác một lần.', t: 'Chọn một việc nhất định xong hôm nay và làm xong.' },
      { h: 'Cứ đi theo nhịp của mình', b: 'Ngày tốt để vững bước trên đường mình. Với người giống mình dễ ganh đua — nhường được thì nhường.', t: 'Tìm cách hợp tác thay vì cạnh tranh.' },
      { h: 'Ngày tốt để nhìn lại mình', b: 'Khí giống nhau chồng lên khiến điểm mạnh yếu hiện rõ. Phát huy điều giỏi, sửa một thói quen hay vấp.', t: 'Ghi lại một thói quen muốn sửa.' }
    ],
    hap: [
      { h: 'Quý nhân chìa tay', b: 'Khí hôm nay kết đôi với tuổi bạn, có phúc về người. Hợp nhờ vả, làm hòa, giới thiệu — hãy chủ động liên lạc.', t: 'Gửi lời hỏi thăm người lâu không liên lạc.' },
      { h: 'Việc gì cũng khớp', b: 'Ngày lục hợp hút nhau, hẹn hò và giao dịch suôn sẻ. Đặc biệt hợp làm chung, ký kết, hẹn hò.', t: 'Chốt cuộc hẹn đã hoãn lâu.' },
      { h: 'Lòng thông nhau', b: 'Không nói cũng hiểu. Hợp tâm sự với gia đình, người yêu; chút tử tế nhỏ đổi lại nhiều.', t: 'Nói lời cảm ơn với người thân.' }
    ],
    samhap: [
      { h: 'Thành một đội, thêm sức', b: 'Hôm nay có khí tam hợp, càng đông việc càng thuận. Đừng ôm một mình, hãy nhờ giúp và đi theo nhóm.', t: 'Rủ thêm một người cùng làm.' },
      { h: 'Thuận dòng', b: 'Khí xung quanh đẩy bạn đi. Hợp khởi đầu mới, thuyết trình, tổ chức gặp mặt.', t: 'Bước bước đầu tiên cho việc mới chỉ nghĩ đến.' },
      { h: 'Tin vui đến', b: 'Ngày tam hợp dễ có tin vui hay cơ hội. Đón nhận cởi mở, vận càng lớn.', t: 'Đừng gạt đi lời đề nghị, hãy xem kỹ.' }
    ],
    chung: [
      { h: 'Vội là va chạm', b: 'Hôm nay xung với tuổi bạn. Kế hoạch dễ đổi, dễ to tiếng — hoãn quyết định lớn và ký kết một ngày.', t: 'Dời quyết định quan trọng sang mai.' },
      { h: 'Giữ gìn thân thể và đường đi', b: 'Ngày xung dễ trục trặc đi lại và sức khỏe. Lái xe chậm, tránh vận động mạnh. Nhưng hợp dọn dẹp.', t: 'Đừng gắng sức, nghỉ sớm.' },
      { h: 'Chao đảo nhưng là dịp đổi mới', b: 'Khí xung cũng rũ bỏ cái cũ. Đừng nóng nảy, dùng ngày này để sắp xếp điều cần đổi.', t: 'Bỏ đi một món không còn cần.' }
    ],
    hae: [
      { h: 'Lời dễ lệch', b: 'Hôm nay có khí hại, dễ hiểu lầm. Nói trực tiếp hơn nhắn tin, điều quan trọng kiểm lại.', t: 'Đọc lại tin nhắn đã gửi.' },
      { h: 'Tin nhưng phải kiểm', b: 'Người thân dễ phật lòng nhau. Tránh vay mượn, bảo lãnh; lời hứa phải rõ.', t: 'Chuyện tiền để hôm khác.' },
      { h: 'Đừng bận lòng chuyện nhỏ', b: 'Chuyện vặt dễ vướng bận. Không có gì to tát, bỏ qua được thì bỏ, tập trung việc mình.', t: 'Đi dạo cho đổi tâm trạng.' }
    ],
    plain: [
      { h: 'Ngày bình thường, cứ thong thả', b: 'Không có khí hút mạnh hay xung — ngày yên ả. Làm đều đặn thì cứ thế tích lũy.', t: 'Gạch dần từng việc trong danh sách.' },
      { h: 'Tận hưởng niềm vui nhỏ', b: 'Không có gì đặc biệt nhưng có niềm vui nho nhỏ. Chăm mình bằng món ăn hay sở thích.', t: 'Tặng mình một món quà nhỏ.' },
      { h: 'Dọn dẹp và chuẩn bị', b: 'Ngày yên, hợp chuẩn bị cho phía trước. Sắp lịch, học, dọn nhà thì tuần sau nhẹ nhàng.', t: 'Ghi sẵn lịch tuần sau.' }
    ]
  },
  year: {
    same: { h: 'Năm tuổi — năm dựng lại chính mình', b: 'Năm nay là năm tuổi của bạn. Xưa nay cho rằng khí chồng lên dễ khiến lòng xao động. Thay vì mở rộng, hãy củng cố nền tảng, khám sức khỏe và rà giấy tờ trước. Nhưng đây là năm tốt nhất để nhìn lại mình và tạo thói quen mới.', t: 'Thu mục tiêu năm về một điều và ghi lại.' },
    hap: { h: 'Năm kết đôi với quý nhân', b: 'Khí năm nay lục hợp với tuổi bạn. Dễ gặp người tốt, được giúp đỡ, thuận cho cưới hỏi, hùn hạp, xin việc, đổi việc. Cùng nhau thì vận lớn hơn — hãy trân trọng nhân duyên.', t: 'Chủ động liên lạc người bạn muốn gặp năm nay.' },
    samhap: { h: 'Năm thuận dòng vươn xa', b: 'Năm nay tam hợp với tuổi bạn, xung quanh đều đẩy bạn lên. Hợp khởi sự, lập đội, học hành. Cơ hội đến đừng chần chừ, và chia công với người cùng làm.', t: 'Bắt đầu một kế hoạch đã hoãn ngay nửa đầu năm.' },
    chung: { h: 'Năm biến động — vừa đi vừa tìm đường', b: 'Năm nay xung với tuổi bạn. Dễ có thay đổi như chuyển nhà, đổi việc, chia tay; cần giữ sức khỏe và an toàn giao thông. Thay vì gồng chịu, chấp nhận điều phải đổi thì đường mới sẽ mở. Hợp đồng lớn hãy xem kỹ.', t: 'Khám sức khỏe và rà bảo hiểm trước.' },
    hae: { h: 'Năm cần để ý quan hệ', b: 'Năm nay hại với tuổi bạn, giữa người thân dễ hiểu lầm, phật lòng. Lời nói và hứa hẹn phải rõ, tránh bảo lãnh và vay mượn. Bền bỉ vun niềm tin thì nửa cuối năm sẽ dễ chịu hơn.', t: 'Giao dịch tiền bạc luôn lập giấy tờ.' },
    plain: { h: 'Năm bền bỉ tích lũy', b: 'Năm nay không có biến lớn cũng không có lực đẩy lớn — một năm đều đặn. Kiên trì việc đang làm thì thực lực và tiền tiết kiệm sẽ tăng dần. Hoàn thành từng việc theo kế hoạch là chiến lược tốt nhất.', t: 'Đặt mục tiêu nhỏ cho mỗi tháng.' }
  }
};
