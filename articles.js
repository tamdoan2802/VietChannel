// VietChannel — dữ liệu bài viết.
// THÊM BÀI MỚI: copy 1 khối {...} trong ARTICLES, đổi các trường theo mẫu.
// Xem HUONG-DAN-THEM-BAI.md. Không cần sửa index.html.
// Trường bắt buộc: id, slug, title, category, topic, region, place, date,
// dateDisplay, excerpt, image, body. Các trường khác có thể để null / [].
const ARTICLES = [
  {
    "id": "nha-may-o-to-newcity",
    "slug": "bai-nha-may-o-to-newcity",
    "title": "Đà Nẵng khởi công nhà máy ô tô công suất 150.000 xe mỗi năm",
    "category": "Kinh tế - Xã hội",
    "topic": "kinh-te-xa-hoi",
    "region": "mien-bien",
    "regionLabel": "Ra phía biển",
    "place": "Đà Nẵng",
    "date": "2026-11-29",
    "dateDisplay": "29/11/2026",
    "excerpt": "Khu liên hợp sản xuất, lắp ráp ô tô NewCity khởi công ngày 27/11 tại Cụm công nghiệp Hòa Liên, công suất 150.000 xe/năm, xe đầu tiên dự kiến xuất xưởng quý IV/2028.",
    "image": "images/nha-may-o-to-newcity.webp",
    "featured": false,
    "body": [
      "Ngày 27/11, Tập đoàn Tân Thành Đô (NewCity Group) phối hợp với UBND TP Đà Nẵng tổ chức khởi công Khu liên hợp sản xuất, lắp ráp ô tô NewCity tại Cụm công nghiệp Hòa Liên. Dự án được kỳ vọng tạo động lực phát triển ngành công nghiệp ô tô và công nghiệp hỗ trợ tại khu vực miền Trung.",
      "Khu liên hợp được xây dựng trên diện tích 58,42 ha, nằm liền kề Khu công nghệ cao Đà Nẵng. Trong đó, diện tích đất sản xuất công nghiệp chiếm 43,17 ha, khu sản xuất chính rộng hơn 30 ha với ba phân xưởng hàn, sơn và lắp ráp, tổng diện tích sàn gần 200.000 m².",
      "Theo thiết kế, nhà máy có công suất khoảng 150.000 xe/năm, tương đương 40 xe/giờ. Các dòng sản phẩm dự kiến gồm ô tô hybrid, xe điện thuần túy (EV) và xe điện mở rộng phạm vi hoạt động (EREV), phục vụ nhu cầu trong nước và từng bước hướng đến thị trường xuất khẩu. Theo kế hoạch, chiếc ô tô đầu tiên dự kiến xuất xưởng vào quý IV/2028, tạo việc làm cho khoảng 1.500 lao động."
    ],
    "fieldNote": {
      "title": "Ghi chép từ hiện trường",
      "place": "Cụm công nghiệp Hòa Liên",
      "body": [
        "Đại biểu, lãnh đạo thành phố Đà Nẵng cùng đại diện Tập đoàn Tân Thành Đô thực hiện nghi thức khởi công Khu liên hợp sản xuất, lắp ráp ô tô NewCity."
      ],
      "creditName": "BP",
      "creditUrl": "https://nongnghiephuuco.vn/da-nang-khoi-cong-nha-may-o-to-cong-suat-150000-xe-moi-nam-18807.html"
    },
    "follow": null,
    "related": [
      {
        "title": "Theo nhịp cồng chiêng ở Phước Trà",
        "href": "#bai-phuoc-tra",
        "text": "Từ một dự án công nghiệp lớn, đọc tiếp câu chuyện kinh tế địa phương ở vùng cao Đà Nẵng."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/da-nang-khoi-cong-nha-may-o-to-cong-suat-150000-xe-moi-nam-18807.html"
      }
    ],
    "caption": "Đại biểu, lãnh đạo thành phố Đà Nẵng cùng đại diện Tập đoàn Tân Thành Đô thực hiện nghi thức khởi công Khu liên hợp sản xuất, lắp ráp ô tô NewCity. (Ảnh: BP)"
  },
  {
    "id": "tin-chi-cac-bon-rung",
    "slug": "bai-tin-chi-cac-bon-rung",
    "title": "Đà Nẵng phát triển tín chỉ các-bon rừng, hướng đến kinh tế xanh",
    "category": "Nông nghiệp - Môi trường",
    "topic": "nong-nghiep-moi-truong",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "place": "Đà Nẵng",
    "date": "2026-11-25",
    "dateDisplay": "25/11/2026",
    "excerpt": "Với khoảng 745.000 ha rừng và đất có rừng, Đà Nẵng đặt mục tiêu triển khai từ 1 đến 3 dự án tín chỉ các-bon rừng đến năm 2030, gắn thị trường các-bon với bảo vệ rừng và sinh kế cộng đồng.",
    "image": "images/tin-chi-cac-bon-rung.webp",
    "featured": false,
    "body": [
      "Với khoảng 745.000 ha rừng và đất có rừng, Đà Nẵng đang từng bước khai thác giá trị kinh tế từ dịch vụ hấp thụ, lưu giữ các-bon. Trong đó, diện tích rừng tự nhiên hơn 503.000 ha, tỷ lệ che phủ rừng đạt 58,25%. Thành phố đặt mục tiêu triển khai từ 1 đến 3 dự án tín chỉ các-bon rừng đến năm 2030.",
      "Tháng 8/2026, UBND TP. Đà Nẵng ban hành Quyết định số 3688/QĐ-UBND, phê duyệt Đề án phát triển và quản lý tín chỉ các-bon rừng giai đoạn 2026 - 2030, định hướng đến năm 2035. Theo Đề án, đến năm 2030, Thành phố phấn đấu có ít nhất 1 dự án đủ điều kiện tham gia giao dịch trên thị trường các-bon trong nước và ký tối thiểu 1 hợp đồng mua bán tín chỉ các-bon.",
      "Việc phát triển tín chỉ các-bon được kỳ vọng tạo thêm nguồn lực tài chính cho công tác quản lý, bảo vệ và phát triển rừng. Tuy nhiên, quá trình này đòi hỏi xác định chính xác hiện trạng rừng, khả năng hấp thụ các-bon và đáp ứng các tiêu chuẩn đo đạc, báo cáo, thẩm định, cùng cơ chế phân chia lợi ích công bằng, minh bạch giữa Nhà nước, chủ rừng và cộng đồng dân cư."
    ],
    "fieldNote": null,
    "follow": null,
    "related": [
      {
        "title": "Dấu chân của đàn voi Quế Phước",
        "href": "#bai-que-phuoc",
        "text": "Cũng là chuyện rừng Đà Nẵng: bẫy ảnh và dấu vết trong rừng giúp lực lượng bảo tồn theo dõi đàn voi chín cá thể."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Môi trường",
        "url": "https://tapchimoitruong.vn/da-nang-phat-trien-tin-chi-cac-bon-rung-huong-den-kinh-te-xanh-16328.html"
      }
    ],
    "caption": "Các đại biểu tham dự Hội thảo, trao đổi và cập nhật những quy định pháp luật liên quan đến phát triển, quản lý tín chỉ các-bon rừng tại TP. Đà Nẵng. Ảnh: PT."
  },
  {
    "id": "evncpc-3-tot",
    "slug": "bai-evncpc-3-tot",
    "title": "Điện lực miền Trung xây dựng môi trường làm việc an toàn từ mô hình “Đơn vị 3 tốt”",
    "category": "Văn hóa - Đời sống",
    "topic": "van-hoa-doi-song",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "place": "Đà Nẵng",
    "date": "2026-11-24",
    "dateDisplay": "24/11/2026",
    "excerpt": "Mô hình “Đơn vị 3 tốt” của Tổng công ty Điện lực miền Trung gắn bảo đảm an ninh trật tự với kỷ luật lao động và văn hóa doanh nghiệp, đưa trách nhiệm an toàn thành công việc hằng ngày.",
    "image": "images/evncpc-3-tot.webp",
    "featured": false,
    "body": [
      "Gắn bảo đảm an ninh trật tự với kỷ luật lao động và văn hóa doanh nghiệp, mô hình “Đơn vị 3 tốt” được Tổng công ty Điện lực miền Trung (EVNCPC) triển khai nhằm đưa phong trào Toàn dân bảo vệ an ninh Tổ quốc vào công việc hằng ngày. Trọng tâm là nâng cao trách nhiệm của từng tập thể, cá nhân trong bảo vệ tài sản, dữ liệu, chấp hành quy trình và phục vụ khách hàng.",
      "Mô hình kết nối ba tiêu chí: tốt về an ninh trật tự (bảo vệ an ninh nội bộ, an ninh kinh tế, an ninh mạng; quản lý tài sản và nâng cao tinh thần cảnh giác), tốt về kỷ luật lao động (chấp hành nội quy, quy trình chuyên môn và quy định an toàn) và tốt về văn hóa doanh nghiệp (môi trường làm việc đoàn kết, văn minh, đề cao trách nhiệm và tinh thần phục vụ).",
      "Tại Ngày hội Toàn dân bảo vệ an ninh Tổ quốc năm 2025, EVNCPC triển khai mô hình đối với ba đơn vị trên địa bàn Đà Nẵng: Công ty Công nghệ thông tin Điện lực miền Trung, Công ty Dịch vụ Điện lực miền Trung và Trung tâm Chăm sóc khách hàng Điện lực miền Trung. Tổng công ty được Bộ Công an tặng Bằng khen vì thành tích xuất sắc trong phong trào Toàn dân bảo vệ an ninh Tổ quốc năm 2025."
    ],
    "fieldNote": null,
    "follow": null,
    "related": [
      {
        "title": "Đà Nẵng khởi công nhà máy ô tô công suất 150.000 xe mỗi năm",
        "href": "#bai-nha-may-o-to-newcity",
        "text": "Cũng là chuyện kinh tế Đà Nẵng: Khu liên hợp ô tô NewCity khởi công tại Cụm công nghiệp Hòa Liên, công suất 150.000 xe/năm."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/dien-luc-mien-trung-xay-dung-moi-truong-lam-viec-an-toan-tu-mo-hinh-don-vi-3-tot-18736.html"
      }
    ],
    "caption": "Trụ sở Tổng công ty Điện lực miền Trung (EVNCPC) tại TP. Đà Nẵng. (Ảnh: Cáp Vương)"
  },
  {
    "id": "phuoc-tra",
    "slug": "bai-phuoc-tra",
    "title": "Theo nhịp cồng chiêng ở Phước Trà",
    "category": "Kinh tế - Xã hội",
    "topic": "kinh-te-xa-hoi",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "place": "Phước Trà",
    "date": "2026-11-23",
    "dateDisplay": "23/11/2026",
    "excerpt": "Đọc về tuyến du lịch cộng đồng ở vùng cao Đà Nẵng, nơi nghề đan lát, cồng chiêng và món cá niên góp phần kể câu chuyện địa phương.",
    "image": "images/phuoc-tra.webp",
    "featured": false,
    "body": [
      "Tại Khu di tích Khu ủy Khu V, xã Phước Trà tổ chức Ngày Văn hóa Việt Nam gắn với Ngày hội Đại đoàn kết toàn dân tộc năm 2026 và ra mắt tuyến trải nghiệm du lịch cộng đồng. Từ những nhịp cồng chiêng, nghề đan lát, xâu cườm đến sản vật cá niên và các phiên chợ vùng cao, địa phương đang từng bước đưa giá trị văn hóa bản địa trở thành sản phẩm du lịch.",
      "Theo lộ trình giới thiệu tại chương trình, từ Nhà làng truyền thống, du khách sẽ đến Di tích lịch sử cấp tỉnh gắn với cuộc khởi nghĩa Làng Ông Tía, tiếp đó là vườn tre Trà Nô bên dòng sông trong xanh, nơi tìm hiểu hoạt động đánh bắt cá niên, rồi cây chò đôi gắn với câu chuyện tình yêu đôi lứa, trước khi tham quan Khu di tích lịch sử quốc gia Khu ủy Khu V rộng gần 20 ha.",
      "Bên cạnh tham quan, du khách còn được trải nghiệm nghề đan lát, xâu cườm, đánh bắt cá niên, bắn nỏ, giã gạo, thưởng thức ẩm thực vùng cao và giao lưu cồng chiêng. Phiên chợ nông sản vùng cao cũng mở thêm hướng tiêu thụ sản phẩm, tạo thêm nguồn thu cho cộng đồng."
    ],
    "fieldNote": {
      "title": "Ghi chép từ hiện trường",
      "place": "Khu di tích Khu ủy Khu V, Phước Trà",
      "body": [
        "Tại ngày hội, người đến xem không chỉ nghe cồng chiêng. Bài gốc ghi nhận các hoạt động trình diễn và trải nghiệm nghề thủ công, trong đó có đan lát và xâu cườm."
      ],
      "creditName": "Cáp Vương và Văn Luận",
      "creditUrl": "https://nongnghiephuuco.vn/da-nang-phuoc-tra-danh-thuc-tiem-nang-du-lich-vung-cao-18704.html"
    },
    "follow": {
      "title": "Đọc lại bối cảnh",
      "date": "2026-10-15",
      "dateDisplay": "15/10/2026",
      "text": "Trước ghi nhận về tuyến du lịch cộng đồng, bài này nói về hư hỏng trên một số tuyến đường qua Phước Trà. Bài mới không xác nhận các tuyến đã sửa xong.",
      "linkText": "Đường lên vùng cao sau mùa mưa",
      "linkHref": "#bai-duong-vung-cao"
    },
    "related": [
      {
        "title": "Đường lên vùng cao sau mùa mưa",
        "href": "#bai-duong-vung-cao",
        "text": "Để hiểu thêm chuyện đi lại, đọc lại ghi nhận về các tuyến đường qua Phước Trà sau mùa mưa."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/da-nang-phuoc-tra-danh-thuc-tiem-nang-du-lich-vung-cao-18704.html"
      }
    ],
    "caption": "Các đại biểu tham dự Ngày Văn hóa Việt Nam gắn với Ngày hội Đại đoàn kết toàn dân tộc năm 2026 tại xã Phước Trà, TP Đà Nẵng. (Ảnh: Văn Luận)"
  },
  {
    "id": "que-phuoc",
    "slug": "bai-que-phuoc",
    "title": "Dấu chân của đàn voi Quế Phước",
    "category": "Nông nghiệp - Môi trường",
    "topic": "nong-nghiep-moi-truong",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "place": "Quế Phước",
    "date": "2026-11-22",
    "dateDisplay": "22/11/2026",
    "excerpt": "Bẫy ảnh và dấu vết trong rừng giúp lực lượng bảo tồn theo dõi đàn voi chín cá thể. Đây là chuyện về bảo tồn, không phải gợi ý tìm voi ngoài thực địa.",
    "image": "images/que-phuoc.webp",
    "featured": false,
    "body": [
      "Bẫy ảnh và dấu vết trong rừng giúp lực lượng bảo tồn theo dõi đàn voi chín cá thể. Đây là chuyện về bảo tồn, không phải gợi ý tìm voi ngoài thực địa."
    ],
    "fieldNote": {
      "title": "Ghi chép từ hiện trường",
      "place": "Rừng Quế Phước",
      "body": [
        "Bài gốc dẫn ghi nhận của lực lượng bảo vệ rừng: ngoài bẫy ảnh, dấu chân trên đất ẩm và cây cỏ bị voi tác động giúp họ lần theo hoạt động của đàn."
      ],
      "creditName": "Ngọc Tuần",
      "creditUrl": "https://nongnghiephuuco.vn/da-nang-phat-hien-dan-voi-9-ca-the-giua-dai-ngan-que-phuoc-18682.html"
    },
    "follow": {
      "title": "Có gì mới so với lần ghi nhận trước?",
      "date": "2026-11-22",
      "dateDisplay": "22/11/2026",
      "text": "Tháng 9, Ban Quản lý rừng đặc dụng Đà Nẵng công bố ghi nhận đàn 9 cá thể qua bẫy ảnh. Bài ngày 22/11 ghi nhận đàn tiếp tục xuất hiện vào giữa tháng 11.",
      "linkText": "Đọc bài tháng 9: Phát hiện đàn voi 9 con tại Khu bảo tồn loài và sinh cảnh voi",
      "linkHref": "https://nbca.gov.vn/phat-hien-dan-voi-9-con-tai-khu-bao-ton-loai-va-sinh-canh-voi/"
    },
    "related": [
      {
        "title": "Qua những khu vườn ở Tiên Phước",
        "href": "#bai-tien-phuoc",
        "text": "Từ chuyện bảo vệ sinh cảnh, chuyển sang một lát cắt khác về cây cối và sinh kế ở những khu vườn miền núi."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/da-nang-phat-hien-dan-voi-9-ca-the-giua-dai-ngan-que-phuoc-18682.html"
      }
    ],
    "caption": "Đàn voi hoang dã gồm các cá thể trưởng thành và voi con di chuyển trong khu vực rừng tự nhiên tại xã Quế Phước, TP Đà Nẵng. (Ảnh: TV)"
  },
  {
    "body": [
      "Ngày 19/11, Trung tâm Ươm tạo Doanh nghiệp Nông nghiệp Công nghệ cao phối hợp với Khoa Sinh – Nông nghiệp – Môi trường, Trường Đại học Sư phạm – Đại học Đà Nẵng tổ chức hội thảo “Nông nghiệp tuần hoàn – Kết nối khoa học, công nghệ và khởi nghiệp đổi mới sáng tạo”. Chương trình có sự tham gia của đại diện cơ quan quản lý, cơ sở giáo dục đại học, nhà khoa học, chuyên gia, doanh nghiệp và cộng đồng khởi nghiệp, với sáu tham luận cùng phiên thảo luận tập trung vào chính sách hỗ trợ, nghiên cứu ứng dụng, chuyển giao công nghệ và phát triển thị trường.",
      "Các tham luận nhấn mạnh công nghệ phải giải quyết được bài toán sản xuất: nông nghiệp tuần hoàn hướng đến sử dụng hiệu quả nguyên liệu, tận dụng phụ phẩm, tiết kiệm năng lượng và giảm chất thải, nhưng mỗi giải pháp cần được xem xét đồng thời về kỹ thuật, chi phí và khả năng vận hành. PGS.TS. Nguyễn Hồ Lam trình bày về nghiên cứu khoa học và phát triển công nghệ giải quyết các bài toán thực tiễn; ông Võ Thành, Giám đốc Trung tâm Khuyến nông TP. Đà Nẵng, chia sẻ về phát triển nông nghiệp tuần hoàn gắn với đổi mới sáng tạo, bảo tồn văn hóa và phát huy tiềm năng địa phương.",
      "Ở góc độ thị trường, TS. Nguyễn Minh Tú (Trường Kinh tế – Đại học Cần Thơ) trình bày về mô hình khởi nghiệp nông nghiệp tuần hoàn gắn với chuỗi giá trị và thị trường, nhấn mạnh việc kết hợp hiệu quả môi trường với hiệu quả kinh tế. Kinh nghiệm thực tiễn được chia sẻ bởi ông Trịnh Công Qui (Công ty Cổ phần Giải pháp BioWraps) và bà Nguyễn Thị Thanh Vân (Công ty Cổ phần Mangora Innovation). Sau hội thảo, hướng kết nối cần được cụ thể hóa bằng bài toán nghiên cứu, địa điểm thử nghiệm và đối tác có nhu cầu ứng dụng."
    ],
    "category": "Nông nghiệp - Môi trường",
    "date": "2026-11-20",
    "dateDisplay": "20/11/2026",
    "excerpt": "Hội thảo ngày 19/11 tại Trường Đại học Sư phạm – Đại học Đà Nẵng đặt trọng tâm vào khả năng đưa nông nghiệp tuần hoàn vào thực tiễn, với sự phối hợp giữa nhà khoa học, khuyến nông, đơn vị ươm tạo và doanh nghiệp.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "nong-nghiep-tuan-hoan",
    "image": "images/nong-nghiep-tuan-hoan.webp",
    "place": "Đà Nẵng",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "related": [
      {
        "href": "#bai-tin-chi-cac-bon-rung",
        "text": "Cũng là chuyện nông nghiệp – môi trường Đà Nẵng: thành phố đặt mục tiêu triển khai từ 1 đến 3 dự án tín chỉ các-bon rừng đến năm 2030.",
        "title": "Đà Nẵng phát triển tín chỉ các-bon rừng, hướng đến kinh tế xanh"
      }
    ],
    "slug": "bai-nong-nghiep-tuan-hoan",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/nong-nghiep-tuan-hoan-ket-noi-nghien-cuu-voi-thi-truong-18646.html"
      }
    ],
    "title": "Nông nghiệp tuần hoàn: Kết nối nghiên cứu với thị trường",
    "topic": "nong-nghiep-moi-truong",
    "caption": "Hội thảo thu hút đông đảo đại biểu, nhà khoa học, doanh nghiệp, giảng viên và sinh viên tham dự."
  },
  {
    "id": "hoi-an-den-long",
    "slug": "bai-hoi-an-den-long",
    "title": "Hội An thắp đèn bên sông Hoài",
    "category": "Văn hóa - Đời sống",
    "topic": "van-hoa-doi-song",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "place": "Hội An",
    "date": "2026-11-18",
    "dateDisplay": "18/11/2026",
    "excerpt": "Phố cổ và Quảng trường sông Hoài dự kiến đón lễ hội đèn lồng quốc tế từ 3 đến 6/12/2026. Một dịp nhìn Hội An kể chuyện di sản bằng ánh sáng. Nếu định ghé, hãy xem lại lịch trước khi đi.",
    "image": "images/hoi-an-den-long.webp",
    "featured": true,
    "body": [
      "Phố cổ và Quảng trường sông Hoài dự kiến đón lễ hội đèn lồng quốc tế từ 3 đến 6/12/2026. Một dịp nhìn Hội An kể chuyện di sản bằng ánh sáng. Nếu định ghé, hãy xem lại lịch trước khi đi."
    ],
    "fieldNote": null,
    "follow": null,
    "related": [
      {
        "title": "Một cuối tuần vị Hàn ở Hội An",
        "href": "#bai-hoi-an-vi-han",
        "text": "Cũng ở Quảng trường sông Hoài, câu chuyện ẩm thực cho thấy một cách khác để phố cổ gặp gỡ những nền văn hóa mới."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/12-thanh-pho-quoc-te-hoi-tu-tai-le-hoi-den-long-hoi-an-18589.html"
      }
    ],
    "caption": "Bà Nguyễn Thị Anh Thi, Phó Chủ tịch UBND thành phố Đà Nẵng muốn khẳng định vị thế của Hội An trong việc tiếp thu tinh hoa văn hóa thế giới và lan tỏa giá trị bản địa ra năm châu. ( Ảnh: Đỗ Phi )"
  },
  {
    "body": [
      "Sau đợt mưa lớn kéo dài, Quốc lộ 24C đoạn qua xã Thanh Bồng (Quảng Ngãi) xuất hiện tình trạng nứt tường chắn taluy dương và sạt lở taluy âm, tiềm ẩn nguy cơ đổ sập, sụt lún, đe dọa an toàn người tham gia giao thông. Hai vị trí hư hỏng nghiêm trọng nằm tại Km74+600 và Km79+030, thuộc thôn Sông Trường, xã Thanh Bồng.",
      "Tại Km74+600, tường chắn bê tông taluy dương dài hơn 20m xuất hiện nhiều vết nứt sau đợt mưa lớn ngày 11/11, trong đó vết nứt ngang kéo dài khoảng 10m; một phần thân tường bị tách khối, bê tông vỡ và rơi xuống rãnh thoát nước. Lượng đất đá phía taluy dương vẫn tiếp tục dịch chuyển, dồn áp lực lên kết cấu tường chắn. Tại Km79+030, nước lũ sông Trường dâng cao gây sạt lở taluy âm dài gần 20m, sạt lở ăn sát vào lề đường, chân các thanh chắn bị khoét rỗng, có điểm tạo thành hàm ếch ăn sâu vào mặt đường nhựa.",
      "UBND xã Thanh Bồng đã chỉ đạo giăng dây, đặt biển cảnh báo tại hai đầu các vị trí hư hỏng và khuyến cáo người dân hạn chế lưu thông qua khu vực nguy hiểm. Theo Sở Xây dựng tỉnh Quảng Ngãi, đợt mưa lớn từ ngày 10–12/11 đã gây sạt lở hơn 100 vị trí taluy dương, taluy âm trên địa bàn; các phòng chuyên môn của Sở đã kiểm tra hiện trạng hai vị trí trên Quốc lộ 24C để đề xuất giải pháp xử lý."
    ],
    "category": "Giao thông - Hạ tầng",
    "date": "2026-11-17",
    "dateDisplay": "17/11/2026",
    "excerpt": "Sau đợt mưa lớn, Quốc lộ 24C đoạn qua xã Thanh Bồng xuất hiện nứt tường chắn tại Km74+600 và sạt lở taluy âm tại Km79+030, tiềm ẩn nguy cơ đổ sập, sụt lún.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "nut-tuong-chan-24c",
    "image": "images/nut-tuong-chan-24c.webp",
    "place": "Quảng Ngãi",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-duong-vung-cao",
        "text": "Cũng là chuyện đường miền núi sau mùa mưa: hành trình lên vùng cao khi mưa lũ vừa đi qua.",
        "title": "Đường lên vùng cao sau mùa mưa"
      }
    ],
    "slug": "bai-nut-tuong-chan-24c",
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Quang-Ngai-Nguy-co-mat-an-toan-giao-thong-do-nut-tuong-chan-sat-lo-Quoc-lo-24C-d29882.html"
      }
    ],
    "title": "Quảng Ngãi: Nguy cơ mất an toàn giao thông do nứt tường chắn, sạt lở Quốc lộ 24C",
    "topic": "giao-thong-ha-tang",
    "caption": "Tường chắn taluy dương tại Km74+600 trên Quốc lộ 24C, đoạn qua thôn Sông Trường, xã Thanh Bồng (Quảng Ngãi), xuất hiện nhiều vết nứt, có nguy cơ đổ sập xuống mặt đường. (Ảnh: PC)"
  },
  {
    "id": "quoc-lo-14d",
    "slug": "bai-quoc-lo-14d",
    "title": "Đà Nẵng thống nhất lộ trình phân luồng xe trên Quốc lộ 14D",
    "category": "Giao thông - Hạ tầng",
    "topic": "giao-thong-ha-tang",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "place": "Đà Nẵng",
    "date": "2026-11-13",
    "dateDisplay": "13/11/2026",
    "excerpt": "Đà Nẵng thống nhất phương án phân luồng trên Quốc lộ 14D: xe chở hàng tiếp tục lưu thông đến hết 31/12/2026, từ 1/1/2027 tổng tải trọng mỗi xe không quá 42 tấn.",
    "image": "images/quoc-lo-14d.webp",
    "featured": false,
    "body": [
      "Công an thành phố Đà Nẵng phối hợp với các đơn vị liên quan khảo sát thực tế trên Quốc lộ 14D để thống nhất phương án phân luồng giao thông trong thời gian triển khai dự án nâng cấp, mở rộng tuyến đường.",
      "Trước mắt, phương tiện vận chuyển hàng hóa tiếp tục lưu thông bình thường trên Quốc lộ 14D đến hết ngày 31/12/2026. Từ ngày 1/1/2027, việc kiểm soát phương tiện thực hiện theo lộ trình mới, với tổng trọng tải dự kiến không vượt quá 42 tấn mỗi xe, bao gồm cả trọng lượng phương tiện và hàng hóa.",
      "Quốc lộ 14D là tuyến giao thông quan trọng kết nối khu vực phía Tây thành phố với Cửa khẩu quốc tế Nam Giang. Trước đó, từ ngày 10/10/2026, các phương tiện tải trọng lớn từ 4 trục trở lên tạm dừng lưu thông trên tuyến để bảo đảm an toàn giao thông và phục vụ thi công."
    ],
    "fieldNote": {
      "title": "Ghi chép từ hiện trường",
      "place": "Quốc lộ 14D",
      "body": [
        "Tại buổi khảo sát, các đơn vị thống nhất tạo điều kiện cho xe chở hàng lưu thông đến hết năm 2026, đồng thời xây dựng lộ trình kiểm soát tải trọng. Lực lượng Cảnh sát giao thông sẽ tăng cường tuần tra, kiểm soát trên toàn tuyến trong quá trình nâng cấp."
      ],
      "creditName": "NT",
      "creditUrl": "https://banduong.vn/Da-Nang-thong-nhat-lo-trinh-phan-luong-xe-tren-Quoc-lo-14D-d28854.html"
    },
    "follow": null,
    "related": [
      {
        "title": "Đường lên vùng cao sau mùa mưa",
        "href": "#bai-duong-vung-cao",
        "text": "Cũng là chuyện đường sá miền núi Đà Nẵng: ghi nhận hư hỏng trên một số tuyến qua Phước Trà sau mùa mưa và cách địa phương ưu tiên sửa chữa."
      }
    ],
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Da-Nang-thong-nhat-lo-trinh-phan-luong-xe-tren-Quoc-lo-14D-d28854.html"
      }
    ],
    "caption": "Các đơn vị chức năng khảo sát thực tế để xây dựng phương án phân luồng giao thông trên Quốc lộ 14D. (Ảnh: NT)"
  },
  {
    "body": [
      "Ngày 30/10, Phó Chủ tịch UBND TP Đà Nẵng Trần Nam Hưng kiểm tra thực tế công tác bồi thường, giải phóng mặt bằng tại 3 dự án: đường trục chính vào Khu công nghiệp Tam Thăng mở rộng; đường trục chính Tam Hòa nối từ Quốc lộ 1 đến đường Võ Chí Công và ĐT.613B; dự án thành phần 1 - Hoàn thiện đường ven biển 129 (Võ Chí Công), đoạn từ ĐT.618 đến ĐT.620. Qua kiểm tra, lãnh đạo thành phố nhận định bồi thường, hỗ trợ, tái định cư và bàn giao mặt bằng vẫn là trở ngại lớn nhất, ảnh hưởng trực tiếp đến tiến độ thi công.",
      "Dự án đường vào Khu công nghiệp Tam Thăng mở rộng dài 5,74 km, tổng mức đầu tư 230 tỷ đồng, đã hoàn thành khoảng 4,55 km, giá trị thực hiện đạt 152/190 tỷ đồng (80%), nhưng đoạn Km3+700 đến Km4+890 qua phường Bàn Thạch còn 44 hồ sơ chưa hoàn thành giải phóng mặt bằng; hợp đồng thi công đã chậm hơn 5 năm so với thời hạn ban đầu sau 4 lần điều chỉnh. Dự án đường trục chính Tam Hòa dài 4,8 km, tổng mức đầu tư 646 tỷ đồng, đã bàn giao khoảng 4 km mặt bằng, còn 54 hồ sơ liên quan đến khoảng 0,82 km chưa giải quyết dứt điểm; công trình dự kiến hoàn thành tháng 12/2026 nhưng chủ đầu tư kiến nghị điều chỉnh đến năm 2027. Dự án hoàn thiện đường ven biển 129 dài khoảng 26,5 km, giá trị thực hiện đạt 660/914 tỷ đồng (72%), đã bàn giao 25,12 km mặt bằng (95%), còn 96 hồ sơ với phạm vi khoảng 1,38 km chưa hoàn tất.",
      "Lãnh đạo thành phố yêu cầu các phương án bồi thường đã trình phải sớm được phê duyệt đầy đủ, chậm nhất ngày 6/11; các địa phương tiếp tục đối thoại, vận động người dân nhận tiền và bàn giao mặt bằng. Thành phố đặt mục tiêu cơ bản hoàn thành bàn giao mặt bằng đối với các trường hợp còn lại trước ngày 30/11/2026; riêng những trường hợp phức tạp phải xử lý, bàn giao chậm nhất trước ngày 31/12/2026."
    ],
    "category": "Giao thông - Hạ tầng",
    "date": "2026-10-31",
    "dateDisplay": "31/10/2026",
    "excerpt": "Ba dự án giao thông trọng điểm phía Nam Đà Nẵng — đường vào Khu công nghiệp Tam Thăng mở rộng, đường trục chính Tam Hòa và đường ven biển 129 — đang vướng giải phóng mặt bằng; thành phố yêu cầu tháo gỡ tồn đọng, cơ bản bàn giao mặt bằng trước 30/11/2026.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Phó Chủ tịch UBND thành phố Trần Nam Hưng kiểm tra hồ sơ, trao đổi với các đơn vị liên quan nhằm tháo gỡ khó khăn trong công tác giải phóng mặt bằng dự án."
      ],
      "creditName": "MP",
      "creditUrl": "https://banduong.vn/Da-Nang-Thao-nut-that-mat-bang-cho-3-du-an-giao-thong-phia-Nam-d28758.html",
      "place": "Đà Nẵng",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "thao-nut-that-mat-bang",
    "image": "images/thao-nut-that-mat-bang.webp",
    "place": "Đà Nẵng",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "related": [
      {
        "href": "#bai-quoc-lo-14d",
        "text": "Cũng là chuyện giao thông Đà Nẵng: lộ trình phân luồng xe trên Quốc lộ 14D.",
        "title": "Đà Nẵng thống nhất lộ trình phân luồng xe trên Quốc lộ 14D"
      }
    ],
    "slug": "bai-thao-nut-that-mat-bang",
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Da-Nang-Thao-nut-that-mat-bang-cho-3-du-an-giao-thong-phia-Nam-d28758.html"
      }
    ],
    "title": "Đà Nẵng: Tháo \"nút thắt\" mặt bằng cho 3 dự án giao thông phía Nam",
    "topic": "giao-thong-ha-tang",
    "caption": "Phó Chủ tịch UBND thành phố Trần Nam Hưng kiểm tra hồ sơ, trao đổi với các đơn vị liên quan nhằm tháo gỡ khó khăn trong công tác giải phóng mặt bằng dự án. (Ảnh: MP)"
  },
  {
    "body": [
      "Chủ tịch UBND tỉnh Quảng Ngãi Nguyễn Đức Tâm vừa chủ trì phiên họp Ban Chỉ đạo thực hiện các công trình trọng điểm, dự án phát triển kinh tế – xã hội có tính lan tỏa của tỉnh, đồng thời họp Ban Chỉ đạo giải phóng mặt bằng dự án đường sắt tốc độ cao Bắc – Nam đoạn qua địa bàn tỉnh. Trước áp lực hoàn thành kế hoạch năm 2026, tỉnh yêu cầu các sở, ngành, địa phương và chủ đầu tư xác định rõ trách nhiệm, thời hạn xử lý công việc, tập trung tháo gỡ vướng mắc về mặt bằng, vật liệu và thi công.",
      "Một yêu cầu trọng tâm là thực hiện nghiêm nguyên tắc “6 rõ”: rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ thẩm quyền và rõ kết quả. Các chủ đầu tư và ban quản lý dự án phải rà soát toàn bộ khối lượng còn lại của từng công trình, xác định hạng mục ưu tiên và tiến độ thực hiện; những dự án đã có mặt bằng phải khẩn trương huy động nhân lực, máy móc và nguồn lực thi công. Tỉnh đặt mục tiêu giải ngân 100% kế hoạch vốn đầu tư công được giao trong năm 2026.",
      "Theo thông tin tại cuộc họp, toàn tỉnh có 21 công trình, dự án thuộc diện Ban Chỉ đạo theo dõi, gồm 11 dự án đầu tư công và 10 dự án đầu tư ngoài ngân sách. Trong lĩnh vực giao thông, đường ven biển Dung Quất – Sa Huỳnh giai đoạn IIa đạt khoảng 91,8% giá trị thi công, giai đoạn IIb đạt 90,8%; đường Hoàng Sa – Dốc Sỏi đạt khoảng 41,5%; cầu Trà Khúc 1 đã khởi công ngày 8/10/2026. Ở nhóm dự án ngoài ngân sách, Khu liên hợp gang thép Hòa Phát Dung Quất 2 đã đưa toàn bộ dây chuyền thép cuộn cán nóng vào vận hành thử nghiệm đồng bộ, công suất 5,6 triệu tấn/năm."
    ],
    "category": "Kinh tế - Xã hội",
    "date": "2026-10-24",
    "dateDisplay": "24/10/2026",
    "excerpt": "Quảng Ngãi yêu cầu các sở, ngành, địa phương và chủ đầu tư chuyển từ báo cáo khó khăn sang chủ động giải quyết vướng mắc, thực hiện nghiêm nguyên tắc “6 rõ” để đẩy nhanh tiến độ các dự án trọng điểm và giải ngân 100% vốn đầu tư công năm 2026.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "quang-ngai-doc-thuc-nha-thau",
    "image": "images/quang-ngai-doc-thuc-nha-thau.webp",
    "place": "Quảng Ngãi",
    "region": "mien-bien",
    "regionLabel": "Ra phía biển",
    "related": [
      {
        "href": "#bai-nha-may-o-to-newcity",
        "text": "Cũng là chuyện dự án trọng điểm khu vực: Khu liên hợp ô tô NewCity khởi công tại Cụm công nghiệp Hòa Liên, công suất 150.000 xe/năm.",
        "title": "Đà Nẵng khởi công nhà máy ô tô công suất 150.000 xe mỗi năm"
      }
    ],
    "slug": "bai-quang-ngai-doc-thuc-nha-thau",
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Quang-Ngai-doc-thuc-nha-thau-thi-cong-cac-du-an-trong-diem-d28701.html"
      }
    ],
    "title": "Quảng Ngãi đốc thúc nhà thầu thi công các dự án trọng điểm",
    "topic": "kinh-te-xa-hoi",
    "caption": "Chủ tịch UBND tỉnh Nguyễn Đức Tâm phát biểu tại phiên họp. (Ảnh: TD)"
  },
  {
    "body": [
      "Sau nhiều năm phát triển, Khu kinh tế mở Chu Lai đã hình thành nền tảng công nghiệp với hệ thống khu công nghiệp, cơ sở sản xuất và hạ tầng vận chuyển hàng hóa. Đến nay, khu kinh tế đã thu hút 265 dự án với tổng vốn đăng ký hơn 165.000 tỷ đồng, gồm 200 dự án trong nước và 65 dự án đầu tư trực tiếp nước ngoài (FDI). Năm 2026, khu kinh tế đặt mục tiêu thu hút thêm 800 triệu USD vốn đầu tư mới, hướng tới mức tăng trưởng trên 11%.",
      "Một trong những lợi thế của Chu Lai là khả năng kết nối giữa khu công nghiệp, cảng biển, sân bay và mạng lưới giao thông đường bộ. Cảng Chu Lai phục vụ hoạt động xuất nhập khẩu, vận chuyển nguyên liệu và phân phối hàng hóa cho doanh nghiệp; sân bay Chu Lai và các tuyến giao thông kết nối khu vực duyên hải miền Trung với Tây Nguyên tạo điều kiện phát triển vận tải, logistics và mở rộng thị trường tiêu thụ sản phẩm.",
      "Theo Quyết định số 860/QĐ-UBND ngày 12/3/2026, UBND thành phố Đà Nẵng đã ban hành danh mục dự án thu hút đầu tư giai đoạn 2026–2030, trong đó có các dự án hạ tầng, đô thị và nhà ở tại Khu kinh tế mở Chu Lai. Theo định hướng quy hoạch đến năm 2030, tầm nhìn năm 2050, Khu kinh tế mở Chu Lai được xác định là một trong những hạt nhân phát triển công nghiệp, dịch vụ và hạ tầng liên kết tại khu vực phía Nam Đà Nẵng."
    ],
    "category": "Kinh tế - Xã hội",
    "date": "2026-10-24",
    "dateDisplay": "24/10/2026",
    "excerpt": "Với nền tảng công nghiệp, cảng biển và logistics, khu vực Chu Lai – Tam Kỳ – Núi Thành đang được định hướng trở thành động lực phát triển kinh tế phía Nam Đà Nẵng.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "chu-lai-tang-truong",
    "image": "images/chu-lai-tang-truong.webp",
    "place": "Đà Nẵng",
    "region": "mien-bien",
    "regionLabel": "Ra phía biển",
    "related": [
      {
        "href": "#bai-nha-may-o-to-newcity",
        "text": "Cũng là chuyện kinh tế Đà Nẵng: Khu liên hợp ô tô NewCity khởi công tại Cụm công nghiệp Hòa Liên, công suất 150.000 xe/năm.",
        "title": "Đà Nẵng khởi công nhà máy ô tô công suất 150.000 xe mỗi năm"
      }
    ],
    "slug": "bai-chu-lai-tang-truong",
    "sources": [
      {
        "name": "Kinh tế Chứng khoán",
        "url": "https://kinhtechungkhoan.vn/chu-lai-mo-rong-du-dia-tang-truong-tao-dong-luc-moi-cho-kinh-te-phia-nam-da-nang"
      }
    ],
    "title": "Chu Lai mở rộng dư địa tăng trưởng, tạo động lực mới cho kinh tế phía Nam Đà Nẵng",
    "topic": "kinh-te-xa-hoi",
    "caption": "Khu công nghiệp với hệ thống nhà xưởng, hạ tầng giao thông đồng bộ, tạo nền tảng thu hút đầu tư và thúc đẩy phát triển kinh tế khu vực phía Nam Đà Nẵng"
  },
  {
    "body": [
      "Ngày 22/10, Sở Công Thương TP Đà Nẵng phối hợp với UBND xã Nam Phước tổ chức khai mạc Chương trình kết nối giao thương giữa doanh nghiệp, hợp tác xã, cơ sở sản xuất, kinh doanh nông sản với các doanh nghiệp xuất khẩu và tổ chức xúc tiến thương mại năm 2026. Chương trình diễn ra từ ngày 22 đến 25/10, quy tụ các cơ quan quản lý, tổ chức xúc tiến thương mại, hiệp hội doanh nghiệp cùng nhiều đơn vị sản xuất, kinh doanh và chủ thể OCOP trên địa bàn thành phố.",
      "Với hơn 50 gian hàng tiêu chuẩn, sự kiện giới thiệu đa dạng sản phẩm, từ OCOP đạt chứng nhận 3-5 sao, nông sản chế biến sâu, sản phẩm công nghiệp nông thôn tiêu biểu đến hàng thủ công mỹ nghệ và đặc sản vùng miền. Trọng tâm của chương trình là tạo điều kiện để doanh nghiệp, hợp tác xã và cơ sở sản xuất tiếp xúc trực tiếp với hệ thống phân phối, đơn vị thu mua và doanh nghiệp xuất khẩu, trao đổi về nhu cầu thị trường, tiêu chuẩn hàng hóa, giá cả và khả năng cung ứng.",
      "Bên cạnh trưng bày và kết nối, chương trình còn tổ chức các phiên kết nối trực tiếp, hội nghị tập huấn về kinh doanh trên sàn thương mại điện tử, livestream bán hàng, truy xuất nguồn gốc, quy chuẩn bao bì và nhãn mác. Theo Phó Giám đốc Sở Công Thương TP Đà Nẵng Huỳnh Xuân Sơn, chương trình hướng đến hỗ trợ doanh nghiệp, hợp tác xã giới thiệu sản phẩm, kết nối với các đơn vị phân phối, doanh nghiệp xuất khẩu và tổ chức xúc tiến thương mại, đưa nông sản địa phương tham gia sâu hơn vào hệ thống phân phối trong nước và từng bước tiếp cận thị trường quốc tế."
    ],
    "category": "Kinh tế - Xã hội",
    "date": "2026-10-23",
    "dateDisplay": "23/10/2026",
    "excerpt": "Ngày 22/10, Đà Nẵng tổ chức Chương trình kết nối giao thương tại xã Nam Phước với hơn 50 gian hàng, tạo cơ hội để doanh nghiệp, hợp tác xã quảng bá nông sản và sản phẩm OCOP, tiếp cận nhà phân phối và tìm đối tác tiêu thụ trong nước và xuất khẩu.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Các sản phẩm nông sản, đặc sản địa phương và sản phẩm OCOP được trưng bày tại gian hàng, góp phần quảng bá thương hiệu, kết nối giao thương và mở rộng thị trường tiêu thụ."
      ],
      "creditName": "TN",
      "creditUrl": "https://nongnghiephuuco.vn/da-nang-ket-noi-giao-thuong-mo-rong-dau-ra-cho-nong-san-va-san-pham-ocop-18082.html",
      "place": "xã Nam Phước",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "ket-noi-giao-thuong-ocop",
    "image": "images/ket-noi-giao-thuong-ocop.webp",
    "place": "Đà Nẵng",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "related": [
      {
        "href": "#bai-ly-son",
        "text": "Cũng là chuyện đặc sản địa phương: chả cá Lý Sơn, từ mẻ cá tươi đến sản phẩm được nhiều người biết đến.",
        "title": "Chả cá Lý Sơn, chuyện từ mẻ cá tươi"
      }
    ],
    "slug": "bai-ket-noi-giao-thuong-ocop",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/da-nang-ket-noi-giao-thuong-mo-rong-dau-ra-cho-nong-san-va-san-pham-ocop-18082.html"
      }
    ],
    "title": "Đà Nẵng kết nối giao thương, mở rộng đầu ra cho nông sản và sản phẩm OCOP",
    "topic": "kinh-te-xa-hoi",
    "caption": "Các sản phẩm nông sản, đặc sản địa phương và sản phẩm OCOP được trưng bày tại gian hàng, góp phần quảng bá thương hiệu, kết nối giao thương và mở rộng thị trường tiêu thụ. (Ảnh: TN)"
  },
  {
    "body": [
      "Trong 9 tháng đầu năm 2026, xã Ia Hrú tập trung chỉ đạo sản xuất vụ Đông xuân 2025–2026 và vụ Mùa 2026, đồng thời hướng dẫn người dân chăm sóc cây trồng, phòng trừ sâu bệnh và chủ động phòng, chống dịch bệnh trên đàn vật nuôi. Tổng diện tích gieo trồng toàn xã đạt 8.870,3 ha, trong đó cà phê 1.326,3 ha, hồ tiêu 285,6 ha, cao su 528 ha, cây ăn quả 597,2 ha và mía 2.300 ha — một trong những cây trồng chủ lực của địa phương.",
      "Trong lĩnh vực chăn nuôi, tổng đàn gia súc toàn xã đạt 35.153 con, gồm trâu, bò, heo và dê; đàn gia cầm đạt 168.713 con. Đàn gia súc, gia cầm phát triển ổn định, chưa xảy ra dịch bệnh trong kỳ báo cáo, nhờ công tác tiêm phòng, vệ sinh, tiêu độc khử trùng chuồng trại được đẩy mạnh.",
      "Để nâng cao giá trị nông sản, xã chú trọng liên kết sản xuất — tiêu thụ, trong đó có liên kết sản xuất đối với 7 mã số vùng trồng sầu riêng, liên kết mía đường tại khu vực phía Đông và chiến dịch cấp mã số vùng trồng cà phê với 43 hộ đăng ký, tổng diện tích 16 ha. Địa phương cũng vận động các chủ thể tham gia Chương trình mỗi xã một sản phẩm (OCOP), tuy nhiên đến thời điểm báo cáo chưa có chủ thể đăng ký tham gia đánh giá."
    ],
    "category": "Nông nghiệp - Môi trường",
    "date": "2026-10-22",
    "dateDisplay": "22/10/2026",
    "excerpt": "Với gần 8.900 ha gieo trồng cùng thế mạnh về cà phê, hồ tiêu, sầu riêng và chăn nuôi, xã Ia Hrú (Gia Lai) từng bước phát huy tiềm năng sản xuất nông nghiệp, đẩy mạnh liên kết tiêu thụ để nâng cao giá trị nông sản và thu nhập cho người dân.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "ia-hru",
    "image": "images/ia-hru.webp",
    "place": "Gia Lai",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-tien-phuoc",
        "text": "Cũng là chuyện nông nghiệp địa phương: những khu vườn ở Tiên Phước và cách người dân gắn bó với đất.",
        "title": "Qua những khu vườn ở Tiên Phước"
      }
    ],
    "slug": "bai-ia-hru",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/gia-lai-ia-hru-phat-huy-the-manh-nang-tam-gia-tri-nong-nghiep-18032-18032.html?shem=aimgspe"
      }
    ],
    "title": "Gia Lai: Ia Hrú phát huy thế mạnh, nâng tầm giá trị nông nghiệp",
    "topic": "nong-nghiep-moi-truong",
    "caption": "Diện tích cà phê, hồ tiêu, cao su và cây ăn quả góp phần tạo nên cơ cấu sản xuất nông nghiệp đa dạng tại xã Ia Hrú, tỉnh Gia Lai."
  },
  {
    "body": [
      "Thị trường bất động sản Đà Nẵng đang bước vào giai đoạn phục hồi và tái cơ cấu, trong đó dòng vốn có xu hướng tìm đến những khu vực còn dư địa phát triển, gắn với hạ tầng và hoạt động kinh tế thực. Bên cạnh các khu vực đô thị trung tâm, phía Nam thành phố dần trở thành điểm được quan tâm nhờ lợi thế quỹ đất, hệ thống giao thông và sự hiện diện của các khu công nghiệp, cảng biển.",
      "Theo số liệu được Báo Đà Nẵng dẫn từ báo cáo kinh tế – xã hội thành phố, trong 5 tháng đầu năm 2026, doanh thu dịch vụ kinh doanh bất động sản đạt 7.898 tỷ đồng, tăng 17,7% so với cùng kỳ năm trước. Riêng tháng 5/2026, doanh thu đạt 1.886 tỷ đồng, tăng 14,3% so với cùng kỳ. Những con số này phản ánh tín hiệu phục hồi của thị trường, dù mức độ tăng trưởng vẫn có sự khác biệt giữa các phân khúc và khu vực.",
      "Trong dòng chảy đó, Vịnh An Hòa City tại xã Núi Thành thu hút sự chú ý nhờ quy mô gần 100 ha, định hướng đô thị đa chức năng và khả năng kết nối với các đầu mối kinh tế của khu vực. Dự án được giới thiệu có mức giá đất nền từ khoảng 11–12 triệu đồng/m², song mức độ hấp thụ của thị trường vẫn phụ thuộc vào tiến độ hạ tầng, nhu cầu thực tế và tính minh bạch của từng sản phẩm."
    ],
    "category": "Kinh tế - Xã hội",
    "date": "2026-10-22",
    "dateDisplay": "22/10/2026",
    "excerpt": "Dòng vốn bất động sản dịch chuyển về phía Nam Đà Nẵng: trong 5 tháng đầu năm 2026, doanh thu dịch vụ kinh doanh bất động sản đạt 7.898 tỷ đồng, tăng 17,7%; Vịnh An Hòa City tại xã Núi Thành nổi lên nhờ quy mô gần 100 ha và kết nối với Khu kinh tế mở Chu Lai.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Hệ thống nhà xưởng, hạ tầng giao thông và các khu sản xuất tại khu vực Chu Lai tạo nền tảng phát triển công nghiệp, thúc đẩy nhu cầu đô thị hóa và bất động sản phía Nam Đà Nẵng."
      ],
      "creditName": "Fanpage Vịnh An Hòa - Vịnh An Hòa City",
      "creditUrl": "https://thuonggiaonline.vn/vinh-an-hoa-tro-thanh-tam-diem-cua-thi-truong-bat-dong-san-o-da-nang-post573778.html",
      "place": "Khu kinh tế mở Chu Lai",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "vinh-an-hoa-bds",
    "image": "images/vinh-an-hoa-bds.webp",
    "place": "Đà Nẵng",
    "region": "mien-bien",
    "regionLabel": "Ra phía biển",
    "related": [
      {
        "href": "#bai-nha-may-o-to-newcity",
        "text": "Cũng là chuyện kinh tế Đà Nẵng: Khu liên hợp ô tô NewCity khởi công tại Cụm công nghiệp Hòa Liên, công suất 150.000 xe/năm.",
        "title": "Đà Nẵng khởi công nhà máy ô tô công suất 150.000 xe mỗi năm"
      }
    ],
    "slug": "bai-vinh-an-hoa-bds",
    "sources": [
      {
        "name": "Thương Gia Online",
        "url": "https://thuonggiaonline.vn/vinh-an-hoa-tro-thanh-tam-diem-cua-thi-truong-bat-dong-san-o-da-nang-post573778.html"
      }
    ],
    "title": "Vịnh An Hòa trở thành tâm điểm của thị trường bất động sản ở Đà Nẵng",
    "topic": "kinh-te-xa-hoi",
    "caption": "Hệ thống nhà xưởng, hạ tầng giao thông và các khu sản xuất tại khu vực Chu Lai tạo nền tảng phát triển công nghiệp, thúc đẩy nhu cầu đô thị hóa và bất động sản phía Nam Đà Nẵng. (Ảnh: Fanpage Vịnh An Hòa - Vịnh An Hòa City)"
  },
  {
    "body": [
      "Trong bối cảnh khu vực phía Nam Đà Nẵng đang mở rộng dư địa phát triển nhờ công nghiệp, logistics và hạ tầng giao thông, Vịnh An Hòa City tại Núi Thành thu hút sự quan tâm bởi quy mô quy hoạch gần 100 ha, vị trí kết nối các đầu mối kinh tế và định hướng phát triển đô thị đa chức năng. Dự án do Công ty Cổ phần Đầu tư Chu Lai – Hội An đầu tư, thuộc hệ sinh thái doanh nghiệp FVG, với tổng diện tích quy hoạch 99,6 ha và 2.741 sản phẩm.",
      "Theo thông tin dự án, giai đoạn đầu được triển khai trên diện tích khoảng 8 ha, với mức đầu tư được công bố khoảng 180 tỷ đồng; giai đoạn tiếp theo có quy mô khoảng 6 ha mở rộng, mức đầu tư khoảng 150 tỷ đồng. Dự án được giới thiệu có mức giá đất nền từ 11–12 triệu đồng/m², đã hoàn thiện về mặt pháp lý sổ hồng từng nền.",
      "Một lợi thế đáng chú ý của dự án là khả năng kết nối với các trục giao thông quan trọng của khu vực, trong đó có tuyến đường ven biển Võ Chí Công và Quốc lộ 1A, đồng thời nằm trong không gian kinh tế có sự hiện diện của cảng Chu Lai, sân bay Chu Lai và các khu công nghiệp. Khi hoạt động sản xuất và dịch vụ tại Chu Lai tiếp tục phát triển, nhu cầu về nhà ở, thương mại và các dịch vụ đô thị có thể gia tăng."
    ],
    "category": "Kinh tế - Xã hội",
    "date": "2026-10-22",
    "dateDisplay": "22/10/2026",
    "excerpt": "Vịnh An Hòa City tại Núi Thành được quy hoạch 99,6 ha với 2.741 sản phẩm, định hướng đô thị đa chức năng gắn với công nghiệp, logistics và hạ tầng giao thông của khu vực Chu Lai.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Phối cảnh tổng thể Vịnh An Hòa, định hướng phát triển không gian đô thị ven biển gắn với cảnh quan, thương mại và hệ thống hạ tầng đồng bộ."
      ],
      "creditName": "Fanpage Vịnh An Hoà City",
      "creditUrl": "https://nguonluc.com.vn/vinh-an-hoa-city-do-thi-trung-tam-kinh-te-moi-cuc-nam-da-nang-a27581.html",
      "place": "Núi Thành",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "vinh-an-hoa-city",
    "image": "images/vinh-an-hoa-city.webp",
    "place": "Đà Nẵng",
    "region": "mien-bien",
    "regionLabel": "Ra phía biển",
    "related": [
      {
        "href": "#bai-nha-may-o-to-newcity",
        "text": "Cũng là chuyện kinh tế Đà Nẵng: Khu liên hợp ô tô NewCity khởi công tại Cụm công nghiệp Hòa Liên, công suất 150.000 xe/năm.",
        "title": "Đà Nẵng khởi công nhà máy ô tô công suất 150.000 xe mỗi năm"
      }
    ],
    "slug": "bai-vinh-an-hoa-city",
    "sources": [
      {
        "name": "Nguồn Lực",
        "url": "https://nguonluc.com.vn/vinh-an-hoa-city-do-thi-trung-tam-kinh-te-moi-cuc-nam-da-nang-a27581.html"
      }
    ],
    "title": "Vịnh An Hòa City: Đô thị trung tâm kinh tế mới cực Nam Đà Nẵng",
    "topic": "kinh-te-xa-hoi",
    "caption": "Phối cảnh tổng thể Vịnh An Hòa, định hướng phát triển không gian đô thị ven biển gắn với cảnh quan, thương mại và hệ thống hạ tầng đồng bộ. (Ảnh: Fanpage Vịnh An Hoà City)"
  },
  {
    "id": "duong-vung-cao",
    "slug": "bai-duong-vung-cao",
    "title": "Đường lên vùng cao sau mùa mưa",
    "category": "Giao thông - Hạ tầng",
    "topic": "giao-thong-ha-tang",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "place": "Miền núi Đà Nẵng",
    "date": "2026-10-15",
    "dateDisplay": "15/10/2026",
    "excerpt": "Bài viết ghi nhận hư hỏng trên một số tuyến qua Phước Trà và cách địa phương ưu tiên sửa chữa. Đây là bối cảnh lúc đăng, không phải cập nhật giao thông hiện tại.",
    "image": "images/duong-vung-cao.webp",
    "featured": false,
    "body": [
      "Bài viết ghi nhận hư hỏng trên một số tuyến qua Phước Trà và cách địa phương ưu tiên sửa chữa. Đây là bối cảnh lúc đăng, không phải cập nhật giao thông hiện tại."
    ],
    "fieldNote": null,
    "follow": {
      "title": "Có gì mới?",
      "date": "2026-11-23",
      "dateDisplay": "23/11/2026",
      "text": "Phước Trà ra mắt tuyến trải nghiệm du lịch cộng đồng. Đây là diễn biến mới về du lịch địa phương, không phải thông báo đường đã sửa xong.",
      "linkText": "Theo nhịp cồng chiêng ở Phước Trà",
      "linkHref": "#bai-phuoc-tra"
    },
    "related": [
      {
        "title": "Theo nhịp cồng chiêng ở Phước Trà",
        "href": "#bai-phuoc-tra",
        "text": "Đi tiếp đến Khu di tích Khu ủy Khu V để đọc về một tuyến trải nghiệm do địa phương giới thiệu."
      }
    ],
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Da-Nang-uu-tien-go-diem-nghen-ha-tang-tao-dong-luc-phat-trien-mien-nui-d28635.html"
      }
    ],
    "caption": "Nhiều vị trí trên tuyến đường ĐH3 bị sạt lở, gây khó khăn cho việc đi lại và tiềm ẩn nguy cơ mất an toàn giao thông. (Ảnh: TV)"
  },
  {
    "body": [
      "Sở Xây dựng TP Đà Nẵng vừa thông báo phương án hạn chế phương tiện trên Quốc lộ 14D nhằm bảo đảm an toàn giao thông và tạo điều kiện triển khai dự án cải tạo, nâng cấp tuyến đường. Theo đó, việc cấm xe tải từ 4 trục trở lên bắt đầu từ 0h ngày 10/10/2026 và kéo dài đến khi dự án hoàn thành, Quốc lộ 14D được thông xe; các phương tiện khác vẫn được lưu thông theo quy định.",
      "Quốc lộ 14D đang được cải tạo, nâng cấp với tổng mức đầu tư hơn 4.518 tỷ đồng, dự kiến hoàn thành trong năm 2027. Tuyến dài khoảng 65,37 km, kết nối khu vực Bến Giằng với Cửa khẩu quốc tế Nam Giang. Trong quá trình thi công, lượng xe tải nặng lưu thông lớn, trong đó có nhiều xe chở quặng, cùng thời tiết mưa nhiều khiến một số đoạn trơn trượt, lầy lội và tiếp tục hư hỏng; tại các khu vực đèo, dốc, xe tải trọng lớn có nguy cơ gây ùn tắc và mất an toàn giao thông.",
      "Lệnh cấm có một số trường hợp ngoại lệ: xe vận chuyển nhu yếu phẩm phục vụ dân sinh, xe cứu hộ, cứu nạn, phương tiện phục vụ thi công dự án cải tạo, nâng cấp Quốc lộ 14D và phương tiện phục vụ thi công Trường Phổ thông nội trú liên cấp Đắc Pring, La Êê, La Dêê cùng các công trình do UBND xã triển khai. Riêng xe chở quặng, Sở Xây dựng đề nghị các đơn vị vận tải tính toán đi tuyến khác hoặc trung chuyển sang xe tải thông thường có tải trọng dưới 25 tấn."
    ],
    "category": "Giao thông - Hạ tầng",
    "date": "2026-10-09",
    "dateDisplay": "09/10/2026",
    "excerpt": "Từ 0h ngày 10/10/2026, xe ô tô tải từ 4 trục trở lên không được lưu thông trên Quốc lộ 14D đoạn qua Đà Nẵng trong thời gian tuyến đường được cải tạo, nâng cấp, nhằm bảo đảm an toàn giao thông.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "cam-xe-tai-14d",
    "image": "images/cam-xe-tai-14d.webp",
    "place": "Đà Nẵng",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-quoc-lo-14d",
        "text": "Cùng tuyến Quốc lộ 14D: lộ trình phân luồng xe đã được thành phố thống nhất trước đó.",
        "title": "Đà Nẵng thống nhất lộ trình phân luồng xe trên Quốc lộ 14D"
      }
    ],
    "slug": "bai-cam-xe-tai-14d",
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Da-Nang-cam-xe-tai-nang-tren-Quoc-lo-14D-tu-ngay-1010-d28603.html"
      }
    ],
    "title": "Đà Nẵng cấm xe tải nặng trên Quốc lộ 14D từ ngày 10/10",
    "topic": "giao-thong-ha-tang",
    "caption": "Từ ngày 10/10, Đà Nẵng cấm xe tải nặng lưu thông trên tuyến đường này nhằm bảo đảm an toàn giao thông."
  },
  {
    "body": [
      "Tại xã Trà Linh, nằm trong vùng núi Ngọc Linh, cây đương quy được lựa chọn thử nghiệm thay cho sắn, bắp truyền thống có giá trị kinh tế thấp. Gia đình anh Hồ Văn Chiến là một trong những hộ tham gia: tháng 11/2025, anh bắt đầu trồng 2.000 cây giống đương quy với sự hỗ trợ của ngành nông nghiệp. Sau gần một năm chăm sóc, gia đình đã bán 50 kg củ, thu khoảng 6 triệu đồng, giá bình quân 120.000 đồng/kg. Mô hình trồng đương quy tại Trà Linh có quy mô 1,44 ha với 11 hộ tham gia, tỷ lệ cây sống đạt trên 90%.",
      "Tại xã Trà Đốc, mặt nước hồ thủy điện Sông Tranh 2 đang trở thành không gian sản xuất mới với mô hình nuôi cá lồng bè. Gia đình ông Phạm Hữu Quốc ở thôn 2 được hỗ trợ 7.200 con cá diêu hồng giống cùng thức ăn để nuôi trong hai lồng bè từ tháng 6/2026. Sau khoảng 2 tháng, cá đạt trọng lượng trung bình khoảng 150 g/con, tỷ lệ sống 85%.",
      "Điểm chung của hai mô hình là bắt đầu từ việc nhận diện đúng lợi thế địa phương: khí hậu, thổ nhưỡng vùng núi Ngọc Linh cho dược liệu; mặt nước lòng hồ Sông Tranh 2 cho thủy sản. Tuy nhiên, để trở thành sinh kế lâu dài, các mô hình cần đi cùng kiểm soát chất lượng, quy trình sản xuất và liên kết tiêu thụ, để người dân không chỉ trồng, nuôi được mà còn tạo ra giá trị ổn định từ sản phẩm."
    ],
    "category": "Nông nghiệp - Môi trường",
    "date": "2026-10-08",
    "dateDisplay": "08/10/2026",
    "excerpt": "Từ những rẫy sắn, bắp hiệu quả thấp đến vùng dược liệu dưới chân núi Ngọc Linh và những lồng cá giữa lòng hồ Sông Tranh 2, người dân miền núi Đà Nẵng đang chuyển đổi sinh kế dựa trên lợi thế tự nhiên của từng địa phương.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Cán bộ Trung tâm Khuyến nông Đà Nẵng khảo sát, hướng dẫn người dân chăm sóc cây đương quy tại xã Trà Linh."
      ],
      "creditName": "HA",
      "creditUrl": "https://nongnghiephuuco.vn/da-nang-mo-huong-sinh-ke-moi-tu-loi-the-vung-cao-17683.html",
      "place": "xã Trà Linh",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "sinh-ke-vung-cao",
    "image": "images/sinh-ke-vung-cao.webp",
    "place": "Đà Nẵng",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-duong-vung-cao",
        "text": "Cũng là chuyện vùng cao Đà Nẵng: con đường lên vùng cao sau mùa mưa.",
        "title": "Đường lên vùng cao sau mùa mưa"
      }
    ],
    "slug": "bai-sinh-ke-vung-cao",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/da-nang-mo-huong-sinh-ke-moi-tu-loi-the-vung-cao-17683.html"
      }
    ],
    "title": "Đà Nẵng mở hướng sinh kế mới từ lợi thế vùng cao",
    "topic": "nong-nghiep-moi-truong",
    "caption": "Cán bộ Trung tâm Khuyến nông Đà Nẵng khảo sát, hướng dẫn người dân chăm sóc cây đương quy tại xã Trà Linh. (Ảnh: HA)"
  },
  {
    "id": "ly-son",
    "slug": "bai-ly-son",
    "title": "Chả cá Lý Sơn, chuyện từ mẻ cá tươi",
    "category": "Kinh tế - Xã hội",
    "topic": "kinh-te-xa-hoi",
    "region": "mien-bien",
    "regionLabel": "Ra phía biển",
    "place": "Lý Sơn",
    "date": "2026-10-07",
    "dateDisplay": "07/10/2026",
    "excerpt": "Từ những chuyến biển đến công đoạn làm chả, bài viết kể cách người dân trên đảo tạo thêm thu nhập từ hải sản đánh bắt được.",
    "image": "images/ly-son.webp",
    "featured": false,
    "body": [
      "Từ những chuyến biển đến công đoạn làm chả, bài viết kể cách người dân trên đảo tạo thêm thu nhập từ hải sản đánh bắt được."
    ],
    "fieldNote": null,
    "follow": null,
    "related": [
      {
        "title": "Qua những khu vườn ở Tiên Phước",
        "href": "#bai-tien-phuoc",
        "text": "Từ mẻ cá ngoài đảo đến nông sản miền núi, cả hai câu chuyện đều bắt đầu ở cách người dân làm ra giá trị từ sản vật địa phương."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/cha-ca-ly-son-tu-san-vat-bien-den-nguon-sinh-ke-moi-17652.html"
      }
    ],
    "caption": "Từ nguồn cá tươi, người dân Lý Sơn chế biến thành chả cá, nâng giá trị sản vật biển. (Ảnh: ĐH)"
  },
  {
    "body": [
      "Từ những vùng quê khác nhau đến Phước Năng lập nghiệp, nhiều hộ dân đang từng bước thay đổi cách nghĩ, cách làm, mạnh dạn đầu tư sản xuất và khai thác lợi thế đất đai để nâng cao thu nhập. Trước đây, cây keo là hướng sản xuất phổ biến tại Phước Năng, nhưng hiệu quả kinh tế chưa cao khiến nhiều hộ bắt đầu tìm hướng đi mới thay vì phụ thuộc vào một loại cây trồng.",
      "Tại thôn Công Năng 1, chị Đồng Thị Hằng — rời Lạng Sơn vào Phước Năng lập nghiệp từ năm 2001 — xây dựng mô hình kinh tế tổng hợp, kết hợp trồng keo với chăn nuôi bò sinh sản, heo và gia cầm, tận dụng đất đai và nguồn vốn vay ưu đãi. Tại thôn 2, anh Nguyễn Xuân Giao, quê Thanh Hóa, cải tạo đất đồi để trồng bưởi da xanh, nhãn, thanh long, sầu riêng, đồng thời kết hợp chăn nuôi gia súc và làm dịch vụ vận tải.",
      "Bên cạnh cây ăn quả, cây dược liệu như sâm, ba kích cũng được xem là hướng mở tại khu vực miền núi, cùng với mô hình kinh tế vườn – rừng – trang trại và đầu tư máy móc, phương tiện phục vụ sản xuất và dịch vụ. Lãnh đạo xã Phước Năng cho biết địa phương đang khuyến khích người dân phát huy lợi thế đất đai, đồng thời tạo điều kiện để bà con tiếp cận nguồn vốn, các chương trình tập huấn và chuyển giao kỹ thuật."
    ],
    "category": "Nông nghiệp - Môi trường",
    "date": "2026-10-07",
    "dateDisplay": "07/10/2026",
    "excerpt": "Thay vì chỉ phụ thuộc vào cây keo, nhiều hộ dân Phước Năng mạnh dạn xây dựng mô hình kinh tế tổng hợp, trồng cây ăn quả, cây dược liệu và mở rộng sang dịch vụ để nâng cao thu nhập.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "phuoc-nang-lam-giau",
    "image": "images/phuoc-nang-lam-giau.webp",
    "place": "Phước Năng, Đà Nẵng",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-phuoc-tra",
        "text": "Cũng là chuyện làm kinh tế ở vùng cao Đà Nẵng: nhịp sống và sinh kế của người dân Phước Trà.",
        "title": "Theo nhịp cồng chiêng ở Phước Trà"
      }
    ],
    "slug": "bai-phuoc-nang-lam-giau",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/da-nang-nguoi-dan-phuoc-nang-doi-tu-duy-mo-huong-lam-giau-17651.html"
      }
    ],
    "title": "Đà Nẵng: Người dân Phước Năng đổi tư duy, mở hướng làm giàu",
    "topic": "nong-nghiep-moi-truong",
    "caption": "Mô hình kinh tế tổng hợp giúp chị Đồng Thị Hằng từng bước nâng cao thu nhập. (Ảnh: HT)"
  },
  {
    "body": [
      "Sau khi tiếp nhận phản ánh về một số công trình vỉa hè thi công kéo dài, Sở Xây dựng TP. Đà Nẵng yêu cầu các chủ đầu tư, đơn vị điều hành dự án rà soát toàn bộ công trình, hạng mục vỉa hè đang triển khai trên địa bàn, đặc biệt lưu ý những vị trí thi công kéo dài, chậm hoàn trả mặt bằng hoặc có nguy cơ ảnh hưởng đến cây xanh và việc đi lại của người dân.",
      "Các nội dung cần rà soát gồm tiến độ và chất lượng thi công, cao độ, kết cấu vỉa hè, khả năng thoát nước, nguy cơ sụt lún, điều kiện bảo đảm an toàn giao thông, vệ sinh môi trường và mỹ quan đô thị. Với những vị trí đã đào xới nhưng chưa hoàn thiện, nhà thầu phải khẩn trương khắc phục, tổ chức thi công theo phương thức cuốn chiếu, hoàn thành dứt điểm từng khu vực trước khi chuyển sang vị trí khác, đồng thời sớm hoàn trả mặt bằng.",
      "Sở Xây dựng lưu ý nguy cơ cải tạo, nâng cấp vỉa hè tác động đến cây xanh hiện hữu: các đơn vị phải xác định vị trí cây xanh trong phạm vi thi công, đánh giá ảnh hưởng đến hệ thống rễ và độ ổn định của cây, hạn chế tối đa việc đào xâm phạm rễ; việc chặt hạ hoặc di chuyển cây xanh không được thực hiện tùy tiện mà phải được cơ quan có thẩm quyền cho phép. Sở cũng yêu cầu khẩn trương kiểm tra, xử lý các nội dung phản ánh tại đường Đỗ Bá, đường Phạm Kiệt và đường Lê Quang Đạo (đoạn từ Ngô Thì Sỹ đến Phan Tứ), khu vực phía trước Nhà thờ thuộc phường Ngũ Hành Sơn."
    ],
    "category": "Văn hóa - Đời sống",
    "date": "2026-10-03",
    "dateDisplay": "03/10/2026",
    "excerpt": "Sở Xây dựng TP. Đà Nẵng yêu cầu các chủ đầu tư, nhà thầu rà soát toàn diện các công trình vỉa hè đang thi công, chấn chỉnh tình trạng kéo dài, chậm hoàn trả mặt bằng và rà soát nguy cơ ảnh hưởng đến cây xanh.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "chan-chinh-via-he",
    "image": "images/chan-chinh-via-he.webp",
    "place": "Đà Nẵng",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "related": [
      {
        "href": "#bai-quoc-lo-14d",
        "text": "Cũng là chuyện hạ tầng giao thông Đà Nẵng: lộ trình phân luồng xe trên Quốc lộ 14D.",
        "title": "Đà Nẵng thống nhất lộ trình phân luồng xe trên Quốc lộ 14D"
      }
    ],
    "slug": "bai-chan-chinh-via-he",
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Da-Nang-chan-chinh-thi-cong-via-he-ra-soat-nguy-co-anh-huong-cay-xanh-d28568.html"
      }
    ],
    "title": "Đà Nẵng chấn chỉnh thi công vỉa hè, rà soát nguy cơ ảnh hưởng cây xanh",
    "topic": "van-hoa-doi-song",
    "caption": "Cây xanh bật gốc, ngã vào khu vực kinh doanh trên đường Tố Hữu, trong bối cảnh vỉa hè cạnh đó đang được đào thi công. (Ảnh: HĐ)"
  },
  {
    "body": [
      "Ngày 2/10, tại xã Tiên Phước, UBND TP Đà Nẵng tổ chức hội thảo “Chuyển đổi số thúc đẩy tăng trưởng hai con số trong phát triển kinh tế vườn, kinh tế trang trại thành phố Đà Nẵng”. Hội thảo đặt ra yêu cầu đưa công nghệ số tham gia sâu hơn vào hoạt động sản xuất nông nghiệp, từ quản lý vùng trồng, theo dõi quy trình chăm sóc, truy xuất nguồn gốc đến quảng bá, tiêu thụ sản phẩm.",
      "Tiên Phước là một trong những địa bàn có nhiều điều kiện để triển khai hướng đi này. Đến tháng 6/2026, xã có hơn 1.768 ha kinh tế vườn, với 1.317 hộ có diện tích vườn từ 1.000 m² trở lên, trong đó 136 vườn đạt tiêu chí vườn mẫu. Thu nhập bình quân từ kinh tế vườn, trang trại đạt khoảng 170 triệu đồng/ha, đóng góp khoảng 42% tổng giá trị sản xuất nông nghiệp của địa phương.",
      "Chuyển đổi số được đặt trong mối quan hệ với toàn bộ chuỗi giá trị, từ sản xuất đến tiêu thụ và dịch vụ. Một trong những hướng được đề xuất là xây dựng cơ sở dữ liệu, bản đồ số về nhà vườn và trang trại trên địa bàn thành phố. Tiên Phước đặt mục tiêu đến năm 2030 có khoảng 2.200 ha kinh tế vườn, xây dựng ít nhất 200 vườn mẫu và nâng thu nhập bình quân lên khoảng 200 triệu đồng/ha."
    ],
    "category": "Nông nghiệp - Môi trường",
    "date": "2026-10-03",
    "dateDisplay": "03/10/2026",
    "excerpt": "Đà Nẵng đang thúc đẩy chuyển đổi số trong kinh tế vườn, kinh tế trang trại nhằm nâng giá trị nông sản, mở rộng thị trường và gắn sản xuất nông nghiệp với du lịch sinh thái, trải nghiệm.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Phó Chủ tịch UBND TP Đà Nẵng Hồ Quang Bửu tham quan, tìm hiểu các sản phẩm OCOP và sản phẩm từ kinh tế vườn được trưng bày tại hội thảo."
      ],
      "creditName": "QV",
      "creditUrl": "https://nongnghiephuuco.vn/so-hoa-kinh-te-vuon-mo-du-dia-tang-truong-moi-cho-da-nang-17553.html",
      "place": "Tiên Phước",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "so-hoa-kinh-te-vuon",
    "image": "images/so-hoa-kinh-te-vuon.webp",
    "place": "Tiên Phước",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-tien-phuoc",
        "text": "Cùng là chuyện vườn Tiên Phước: những khu vườn, cây trái và đời sống làng quê phía Tây Đà Nẵng.",
        "title": "Qua những khu vườn ở Tiên Phước"
      }
    ],
    "slug": "bai-so-hoa-kinh-te-vuon",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/so-hoa-kinh-te-vuon-mo-du-dia-tang-truong-moi-cho-da-nang-17553.html"
      }
    ],
    "title": "Số hóa kinh tế vườn, mở dư địa tăng trưởng mới cho Đà Nẵng",
    "topic": "nong-nghiep-moi-truong",
    "caption": "Hội thảo “Chuyển đổi số thúc đẩy tăng trưởng hai con số trong phát triển kinh tế vườn, kinh tế trang trại” tại Đà Nẵng."
  },
  {
    "body": [
      "Sáng 1/10, TP. Đà Nẵng tổ chức lễ kỷ niệm 150 năm ngày sinh cụ Huỳnh Thúc Kháng (1/10/1876 - 1/10/2026). Tham dự buổi lễ có Chủ tịch Quốc hội Trần Thanh Mẫn, Phó Chủ tịch nước Võ Thị Ánh Xuân cùng đại diện lãnh đạo các cơ quan Trung ương, địa phương, các thế hệ lãnh đạo Đà Nẵng, Quảng Nam qua các thời kỳ và đại diện gia tộc cụ Huỳnh Thúc Kháng.",
      "Cụ Huỳnh Thúc Kháng sinh ngày 1/10/1876 tại làng Thạnh Bình, nay thuộc TP. Đà Nẵng. Năm 1900, cụ đỗ Giải nguyên; năm 1904, cụ đỗ đầu kỳ thi Hội và đỗ Tiến sĩ. Cùng các chí sĩ Phan Châu Trinh, Trần Quý Cáp, cụ khởi xướng và vận động phong trào Duy Tân, sau đó sáng lập và làm chủ bút báo Tiếng Dân. Sau Cách mạng Tháng Tám năm 1945, cụ tham gia Chính phủ cách mạng lâm thời và được giao giữ chức Quyền Chủ tịch nước Việt Nam Dân chủ Cộng hòa vào tháng 6/1946. Cụ qua đời ngày 21/4/1947, phần mộ được an táng trên núi Thiên Ấn, Quảng Ngãi theo nguyện vọng của cụ.",
      "Phát biểu tại lễ kỷ niệm, Chủ tịch Quốc hội Trần Thanh Mẫn nhấn mạnh ở cụ Huỳnh có sự kết hợp giữa lòng yêu nước, trí tuệ, bản lĩnh, tư duy độc lập, tinh thần canh tân và đạo đức của một người suốt đời đặt lợi ích của đất nước, nhân dân lên trên lợi ích cá nhân. Bí thư Thành ủy Đà Nẵng Lê Ngọc Quang cho rằng việc tưởng niệm cụ không chỉ nhằm nhìn lại quá khứ mà còn đặt ra trách nhiệm đối với hiện tại và tương lai, nhất là trong giáo dục truyền thống cho các thế hệ trẻ."
    ],
    "category": "Văn hóa - Đời sống",
    "date": "2026-10-02",
    "dateDisplay": "02/10/2026",
    "excerpt": "Sáng 1/10, TP. Đà Nẵng tổ chức lễ kỷ niệm 150 năm ngày sinh cụ Huỳnh Thúc Kháng (1/10/1876 - 1/10/2026), tưởng nhớ một chí sĩ yêu nước, nhà văn hóa, nhà báo và nhà lãnh đạo có nhiều đóng góp đối với đất nước.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "huynh-thuc-khang-150-nam",
    "image": "images/huynh-thuc-khang-150-nam.webp",
    "place": "Đà Nẵng",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "related": [
      {
        "href": "#bai-phuoc-tra",
        "text": "Cũng là chuyện văn hóa, truyền thống của đất Đà Nẵng: nhịp cồng chiêng ở Phước Trà.",
        "title": "Theo nhịp cồng chiêng ở Phước Trà"
      }
    ],
    "slug": "bai-huynh-thuc-khang-150-nam",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/da-nang-tuong-niem-150-nam-ngay-sinh-cu-huynh-thuc-khang-17537.html"
      }
    ],
    "title": "Đà Nẵng tưởng niệm 150 năm ngày sinh cụ Huỳnh Thúc Kháng",
    "topic": "van-hoa-doi-song",
    "caption": "Chủ tịch Quốc hội Trần Thanh Mẫn tham quan, tìm hiểu các tư liệu về cuộc đời, sự nghiệp của chí sĩ Huỳnh Thúc Kháng."
  },
  {
    "body": [
      "Tại Chương trình giới thiệu, quảng bá Sâm Ngọc Linh và dược liệu thành phố Đà Nẵng tháng 9/2026, bên cạnh Sâm Ngọc Linh và các sản phẩm chế biến từ sâm, nhiều loại dược liệu, sản vật đặc trưng vùng núi cũng được giới thiệu đến người dân và du khách. Các sản phẩm khá đa dạng, từ nấm lim xanh, nấm linh chi, mật ong, sơn tra, nhàu đến những sản phẩm chế biến từ quế như nước lau sàn, xịt phòng, nhang, nến thơm, cho thấy nguyên liệu bản địa đang từng bước được đưa vào chế biến thay vì chủ yếu tiêu thụ dưới dạng nguyên liệu thô.",
      "Gắn bó hơn 12 năm với các loại dược liệu, chị Nguyễn Thị Cúc, chủ hộ kinh doanh Cúc Nguyễn Nấm Lim Xanh Tự Nhiên ở xã Thạnh Mỹ, mang đến chương trình các sản phẩm nấm lim xanh tự nhiên, nấm linh chi tự nhiên, mật ong tự nhiên và Sâm Ngọc Linh. Người trẻ vùng cao cũng tham gia quảng bá sản vật quê hương, như Trương Thị Yến Nhi, sinh viên ngành Văn hóa du lịch, giới thiệu các sản phẩm làm từ quế của xã Trà Leng với mong muốn sản phẩm của bà con được nhiều người biết đến, có thị trường và tạo thêm sinh kế.",
      "Thành phố đang định hướng phát triển dược liệu theo hướng hình thành chuỗi giá trị thay vì chỉ tập trung vào sản xuất nguyên liệu. Ngày 9/9/2026, UBND thành phố Đà Nẵng phê duyệt Đề án nâng cao năng lực Trung tâm Phát triển Sâm Ngọc Linh và Dược liệu giai đoạn 2026-2030, định hướng đến năm 2045, với mục tiêu phát triển 100.000 ha vùng Sâm Ngọc Linh và dược liệu đến năm 2030. Cùng với đó, Nghị quyết số 50/2026/NQ-HĐND về cơ chế khuyến khích bảo tồn, phát triển Sâm Ngọc Linh và các cây dược liệu khác, chương trình OCOP và chế biến sâu được kỳ vọng giúp dược liệu vùng cao tăng giá trị và mở rộng thị trường."
    ],
    "category": "Nông nghiệp - Môi trường",
    "date": "2026-09-28",
    "dateDisplay": "28/09/2026",
    "excerpt": "Bên cạnh Sâm Ngọc Linh, nhiều sản phẩm từ dược liệu và sản vật núi rừng vùng cao Đà Nẵng đang được đưa đến gần hơn với thị trường, mở thêm sinh kế cho người dân.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Nhiều sản phẩm dược liệu như nấm linh chi, nấm lim xanh được giới thiệu, quảng bá, góp phần mở rộng thị trường cho sản vật vùng cao."
      ],
      "creditName": "QK",
      "creditUrl": "https://nongnghiephuuco.vn/duoc-lieu-vung-cao-da-nang-tim-duong-ra-thi-truong-mo-sinh-ke-cho-nguoi-dan-17448.html",
      "place": "Chương trình giới thiệu, quảng bá Sâm Ngọc Linh và dược liệu TP. Đà Nẵng",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "duoc-lieu-vung-cao",
    "image": "images/duoc-lieu-vung-cao.webp",
    "place": "Đà Nẵng",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-duong-vung-cao",
        "text": "Cũng là chuyện vùng cao Đà Nẵng: con đường lên vùng cao sau mùa mưa.",
        "title": "Đường lên vùng cao sau mùa mưa"
      }
    ],
    "slug": "bai-duoc-lieu-vung-cao",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/duoc-lieu-vung-cao-da-nang-tim-duong-ra-thi-truong-mo-sinh-ke-cho-nguoi-dan-17448.html"
      }
    ],
    "title": "Dược liệu vùng cao Đà Nẵng tìm đường ra thị trường, mở sinh kế cho người dân",
    "topic": "nong-nghiep-moi-truong",
    "caption": "Nhiều sản phẩm dược liệu như nấm linh chi, nấm lim xanh được giới thiệu, quảng bá, góp phần mở rộng thị trường cho sản vật vùng cao. (Ảnh: QK)"
  },
  {
    "body": [
      "Chỉ vài năm trước, khu vực này là hơn 3 ha đồi đá sỏi, đất chai cứng sau nhiều năm trồng keo, chu kỳ khai thác kéo dài 5-7 năm nhưng giá trị kinh tế không cao. Năm 2023, anh Trương Văn Arin (SN 1988), Giám đốc HTX Nông nghiệp Rừng Bảo, quyết định thuê hơn 32.000 m² đất đồi để phát triển mô hình cây ăn quả, bắt đầu bằng việc hồi sinh đất: đào đá, san gạt mặt bằng, khoan giếng tìm nguồn nước, bổ sung phân hữu cơ và chế phẩm vi sinh để tái tạo hệ vi sinh.",
      "Trên diện tích hơn 3 ha, HTX lựa chọn trồng ổi lê Đài Loan và mận An Phước, đầu tư hệ thống tưới nhỏ giọt công nghệ Israel với hệ thống hòa phân tự động, ưu tiên phân hữu cơ kết hợp chế phẩm sinh học. Anh Arin áp dụng kỹ thuật “ổi chuyền”, chủ động điều tiết thời điểm ra hoa và kết trái để cây cho thu hoạch quanh năm. Nhờ đó, mỗi tháng khu vườn cung ứng khoảng 1-2 tấn ổi ra thị trường; năm 2026, HTX đặt mục tiêu đạt khoảng 50 tấn ổi, tương đương năng suất gần 50 kg mỗi cây.",
      "Không dừng lại ở sản xuất, HTX đang xúc tiến xây dựng thương hiệu, hoàn thiện hồ sơ OCOP và liên kết với sáu hộ dân lân cận để hình thành vùng chuyên canh hơn 4 ha, từng bước hướng đến thị trường xuất khẩu. Anh Arin còn ấp ủ phát triển mô hình nông nghiệp kết hợp du lịch trải nghiệm, liên kết với các hộ kinh doanh địa phương như gà Đèo Le, phở sắn Quế Sơn để phục vụ du khách. Theo ông Nguyễn Chí Tùng, Phó Chủ tịch UBND xã Quế Sơn, đây là một trong những điển hình về chuyển đổi cây trồng theo hướng ứng dụng công nghệ cao trên địa bàn."
    ],
    "category": "Nông nghiệp - Môi trường",
    "date": "2026-09-28",
    "dateDisplay": "28/09/2026",
    "excerpt": "Từ vùng đồi chỉ quen với cây keo cho hiệu quả kinh tế thấp, HTX Nông nghiệp Rừng Bảo ở xã Quế Sơn đã chuyển sang trồng ổi lê Đài Loan ứng dụng công nghệ cao, tạo nguồn thu ổn định quanh năm.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "doi-keo-trong-oi",
    "image": "images/doi-keo-trong-oi.webp",
    "place": "Quế Sơn, Đà Nẵng",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [
      {
        "href": "#bai-tien-phuoc",
        "text": "Cũng là chuyện vườn tược miền núi Đà Nẵng: những khu vườn ở Tiên Phước.",
        "title": "Qua những khu vườn ở Tiên Phước"
      }
    ],
    "slug": "bai-doi-keo-trong-oi",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/vung-doi-keo-lot-xac-nho-chuyen-huong-trong-oi-ung-dung-cong-nghe-cao-17449.html"
      }
    ],
    "title": "Vùng đồi keo “lột xác” nhờ chuyển hướng trồng ổi ứng dụng công nghệ cao",
    "topic": "nong-nghiep-moi-truong",
    "caption": "Triền đồi Quế Sơn, Đà Nẵng được “đánh thức” bằng mô hình trồng cây ăn quả ứng dụng công nghệ cao, thay thế diện tích keo tràm cho hiệu quả thấp."
  },
  {
    "body": [
      "Ngày 25/9 vừa qua, ông Lê Anh Tuấn, Giám đốc Ban Quản lý dự án đường cao tốc Đà Nẵng - Quảng Ngãi, cho biết toàn bộ hạng mục nút giao Trì Bình - Dung Quất đã được thi công hoàn thành, dự kiến đưa vào khai thác từ ngày 30/9. Nút giao được xây dựng trên diện tích khoảng 7 ha, phần đường dẫn dài khoảng 1,1 km, có vai trò kết nối tuyến cao tốc Đà Nẵng - Quảng Ngãi với khu vực Dung Quất, góp phần hoàn thiện mạng lưới giao thông phục vụ Khu kinh tế Dung Quất.",
      "Quá trình hoàn thiện nút giao gặp không ít trở ngại do điều kiện địa chất phức tạp. Tại khu vực nhánh A từng xảy ra sạt trượt, trong khi một số vị trí trên tuyến đường dẫn xuất hiện hiện tượng lún. Các đơn vị thi công đã triển khai giải pháp gia cố, trong đó xây dựng tường chắn tại nhánh A nhằm hạn chế nguy cơ tiếp tục sạt trượt. Phần mặt đường hiện đáp ứng các yêu cầu kỹ thuật để đưa vào khai thác, song chủ đầu tư sẽ tiếp tục theo dõi diễn biến lún trong thời gian đầu vận hành và thực hiện các giải pháp bù lún khi phát sinh.",
      "Cao tốc Đà Nẵng - Quảng Ngãi được thông xe toàn tuyến vào tháng 8/2018, với tổng mức đầu tư khoảng 34.000 tỷ đồng, nhưng thời điểm đó nút giao Trì Bình - Dung Quất vẫn chưa thể hoàn thành do nền đất yếu, taluy thường xuyên sạt trượt, sau đó tiếp tục khó khăn về nguồn vốn. Đến tháng 5/2025, dự án được tái khởi động với nguồn vốn khoảng 120 tỷ đồng để hoàn thiện các hạng mục còn lại. Sau hơn một năm triển khai trở lại, công trình đã hoàn thành các hạng mục cốt lõi và được đánh giá đủ điều kiện để thông xe."
    ],
    "category": "Giao thông - Hạ tầng",
    "date": "2026-09-26",
    "dateDisplay": "26/09/2026",
    "excerpt": "Sau nhiều năm đình trệ, nút giao Trì Bình - Dung Quất trên tuyến cao tốc Đà Nẵng - Quảng Ngãi đã hoàn thành các hạng mục chính, dự kiến thông xe ngày 30/9, mở kết nối trực tiếp với Khu kinh tế Dung Quất.",
    "featured": false,
    "fieldNote": {
      "body": [
        "Toàn cảnh nút giao Trì Bình - Dung Quất sau khi hoàn thiện, chuẩn bị thông xe."
      ],
      "creditName": "QT",
      "creditUrl": "https://banduong.vn/Nut-giao-Tri-Binh---Dung-Quat-san-sang-thong-xe-sau-8-nam-dang-do-d28520.html",
      "place": "Nút giao Trì Bình - Dung Quất",
      "title": "Ghi chép từ hiện trường"
    },
    "follow": null,
    "id": "nut-giao-tri-binh-dung-quat",
    "image": "images/nut-giao-tri-binh-dung-quat.webp",
    "place": "Dung Quất, Quảng Ngãi",
    "region": "mien-bien",
    "regionLabel": "Ra phía biển",
    "related": [
      {
        "href": "#bai-quoc-lo-14d",
        "text": "Cũng là chuyện giao thông: Đà Nẵng thống nhất lộ trình phân luồng xe trên Quốc lộ 14D.",
        "title": "Đà Nẵng thống nhất lộ trình phân luồng xe trên Quốc lộ 14D"
      }
    ],
    "slug": "bai-nut-giao-tri-binh-dung-quat",
    "sources": [
      {
        "name": "Bạn Đường",
        "url": "https://banduong.vn/Nut-giao-Tri-Binh---Dung-Quat-san-sang-thong-xe-sau-8-nam-dang-do-d28520.html"
      }
    ],
    "title": "Nút giao Trì Bình - Dung Quất sẵn sàng thông xe sau 8 năm dang dở",
    "topic": "giao-thong-ha-tang",
    "caption": "Toàn cảnh nút giao Trì Bình - Dung Quất sau khi hoàn thiện, chuẩn bị thông xe. (Ảnh: QT)"
  },
  {
    "id": "hoi-an-vi-han",
    "slug": "bai-hoi-an-vi-han",
    "title": "Một cuối tuần vị Hàn ở Hội An",
    "category": "Văn hóa - Đời sống",
    "topic": "van-hoa-doi-song",
    "region": "pho-ven-song",
    "regionLabel": "Phố ven sông",
    "place": "Hội An",
    "date": "2026-09-25",
    "dateDisplay": "25/09/2026",
    "excerpt": "Đọc lại câu chuyện về sự kiện tháng 9/2026 ở Quảng trường sông Hoài, nơi khách ghé các gian ẩm thực và thử tự tay làm món Hàn.",
    "image": "images/hoi-an-vi-han.webp",
    "featured": false,
    "body": [
      "Đọc lại câu chuyện về sự kiện tháng 9/2026 ở Quảng trường sông Hoài, nơi khách ghé các gian ẩm thực và thử tự tay làm món Hàn."
    ],
    "fieldNote": null,
    "follow": null,
    "related": [
      {
        "title": "Hội An thắp đèn bên sông Hoài",
        "href": "#bai-hoi-an-den-long",
        "text": "Rời các gian bếp, trở lại Quảng trường sông Hoài để xem Hội An chuẩn bị kể chuyện di sản bằng ánh sáng."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/hoi-an-mo-khong-gian-trai-nghiem-am-thuc-va-van-hoa-han-quoc-17383.html"
      }
    ],
    "caption": "Người dân và du khách trải nghiệm, thưởng thức các sản phẩm K-Food tại các gian hàng trong khuôn khổ lễ hội."
  },
  {
    "body": [
      "Văn phòng Đăng ký đất đai tỉnh Gia Lai là đơn vị sự nghiệp công lập thuộc Sở Nông nghiệp và Môi trường. Văn phòng thực hiện đăng ký đất đai, cấp Giấy chứng nhận quyền sử dụng đất, đo đạc, chỉnh lý và lập bản đồ địa chính; đồng thời xây dựng, quản lý, vận hành, khai thác hệ thống thông tin đất đai và cung cấp dịch vụ công về đất đai trên địa bàn tỉnh.",
      "Văn phòng đang đẩy mạnh ứng dụng công nghệ thông tin trong quản lý, cập nhật và xử lý hồ sơ, hướng tới từng bước hình thành phương thức quản trị đất đai trên môi trường số. Một trong những nội dung được triển khai là ứng dụng hệ thống thông tin quản lý đất đai VNPT-iLIS — từ năm 2023, Văn phòng đã tổ chức tập huấn, hướng dẫn cán bộ sử dụng phần mềm trong các quy trình như cấp Giấy chứng nhận lần đầu, đăng ký biến động, lập phiếu chuyển thuế điện tử, đăng ký thửa đất và biên tập, in Giấy chứng nhận.",
      "Hiệu quả của quá trình đổi mới được thể hiện qua hoạt động giải quyết hồ sơ: trong quý I/2026, Văn phòng đã xử lý trước và đúng hạn 68.770/69.073 hồ sơ, tương ứng 99,56%. Khi dữ liệu được chuẩn hóa và khai thác hiệu quả, đất đai không chỉ được quản lý dưới góc độ hồ sơ hành chính mà còn trở thành một nguồn dữ liệu phục vụ hoạch định và tổ chức sản xuất."
    ],
    "category": "Văn hóa - Đời sống",
    "date": "2026-09-25",
    "dateDisplay": "25/09/2026",
    "excerpt": "Từ chuẩn hóa, cập nhật dữ liệu đến số hóa hồ sơ và ứng dụng công nghệ trong giải quyết thủ tục, Văn phòng Đăng ký đất đai tỉnh Gia Lai đang từng bước đổi mới phương thức quản lý đất đai theo hướng hiện đại, minh bạch và dựa trên dữ liệu.",
    "featured": false,
    "fieldNote": null,
    "follow": null,
    "id": "dang-ky-dat-dai-gia-lai",
    "image": "images/dang-ky-dat-dai-gia-lai.webp",
    "place": "Gia Lai",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "related": [],
    "slug": "bai-dang-ky-dat-dai-gia-lai",
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/van-phong-dang-ky-dat-dai-tinh-gia-lai-so-hoa-quan-tri-lay-du-lieu-phuc-vu-nguoi-dan-17381.html"
      }
    ],
    "title": "Văn phòng Đăng ký đất đai tỉnh Gia Lai số hóa quản trị, lấy dữ liệu phục vụ người dân",
    "topic": "van-hoa-doi-song",
    "caption": "Văn phòng Đăng ký đất đai tỉnh Gia Lai đẩy mạnh số hóa, hướng tới nâng cao hiệu quả quản lý và phục vụ người dân. (Ảnh: ĐVCC)"
  },
  {
    "id": "tien-phuoc",
    "slug": "bai-tien-phuoc",
    "title": "Qua những khu vườn ở Tiên Phước",
    "category": "Nông nghiệp - Môi trường",
    "topic": "nong-nghiep-moi-truong",
    "region": "mien-nui",
    "regionLabel": "Qua miền núi",
    "place": "Tiên Phước",
    "date": "2026-09-23",
    "dateDisplay": "23/09/2026",
    "excerpt": "Bài viết nhìn lại truyền thống làm vườn và cách người dân phát triển nông sản, đồng thời tìm cơ hội kết nối với du lịch sinh thái.",
    "image": "images/tien-phuoc.webp",
    "featured": false,
    "body": [
      "Bài viết nhìn lại truyền thống làm vườn và cách người dân phát triển nông sản, đồng thời tìm cơ hội kết nối với du lịch sinh thái."
    ],
    "fieldNote": null,
    "follow": null,
    "related": [
      {
        "title": "Theo nhịp cồng chiêng ở Phước Trà",
        "href": "#bai-phuoc-tra",
        "text": "Từ vườn nhà ở Tiên Phước, đọc tiếp cách Phước Trà đưa nghề thủ công và sản vật vào một tuyến trải nghiệm."
      }
    ],
    "sources": [
      {
        "name": "Tạp chí Nông nghiệp Hữu cơ Việt Nam",
        "url": "https://nongnghiephuuco.vn/tien-phuoc-nang-gia-tri-tu-nhung-khu-vuon-xanh-17318.html"
      }
    ],
    "caption": "Kinh tế vườn, trang trại tại Tiên Phước đạt thu nhập bình quân khoảng 170 triệu đồng/ha, chiếm 42% giá trị sản xuất nông nghiệp."
  }
];
