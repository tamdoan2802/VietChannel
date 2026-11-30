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
    "category": "Kinh tế địa phương",
    "topic": "kinh-te",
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
    ]
  },
  {
    "id": "tin-chi-cac-bon-rung",
    "slug": "bai-tin-chi-cac-bon-rung",
    "title": "Đà Nẵng phát triển tín chỉ các-bon rừng, hướng đến kinh tế xanh",
    "category": "Môi trường",
    "topic": "moi-truong",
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
    ]
  },
  {
    "id": "evncpc-3-tot",
    "slug": "bai-evncpc-3-tot",
    "title": "Điện lực miền Trung xây dựng môi trường làm việc an toàn từ mô hình “Đơn vị 3 tốt”",
    "category": "Đời sống - Xã hội",
    "topic": "doi-song",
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
    ]
  },
  {
    "id": "phuoc-tra",
    "slug": "bai-phuoc-tra",
    "title": "Theo nhịp cồng chiêng ở Phước Trà",
    "category": "Kinh tế địa phương",
    "topic": "kinh-te",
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
    ]
  },
  {
    "id": "que-phuoc",
    "slug": "bai-que-phuoc",
    "title": "Dấu chân của đàn voi Quế Phước",
    "category": "Môi trường",
    "topic": "moi-truong",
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
    ]
  },
  {
    "id": "hoi-an-den-long",
    "slug": "bai-hoi-an-den-long",
    "title": "Hội An thắp đèn bên sông Hoài",
    "category": "Đời sống - Xã hội",
    "topic": "doi-song",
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
    ]
  },
  {
    "id": "quoc-lo-14d",
    "slug": "bai-quoc-lo-14d",
    "title": "Đà Nẵng thống nhất lộ trình phân luồng xe trên Quốc lộ 14D",
    "category": "Giao thông - Hạ tầng",
    "topic": "giao-thong",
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
    ]
  },
  {
    "id": "duong-vung-cao",
    "slug": "bai-duong-vung-cao",
    "title": "Đường lên vùng cao sau mùa mưa",
    "category": "Giao thông - Hạ tầng",
    "topic": "giao-thong",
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
    ]
  },
  {
    "id": "ly-son",
    "slug": "bai-ly-son",
    "title": "Chả cá Lý Sơn, chuyện từ mẻ cá tươi",
    "category": "Kinh tế địa phương",
    "topic": "kinh-te",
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
    ]
  },
  {
    "id": "hoi-an-vi-han",
    "slug": "bai-hoi-an-vi-han",
    "title": "Một cuối tuần vị Hàn ở Hội An",
    "category": "Đời sống - Xã hội",
    "topic": "doi-song",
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
    ]
  },
  {
    "id": "tien-phuoc",
    "slug": "bai-tien-phuoc",
    "title": "Qua những khu vườn ở Tiên Phước",
    "category": "Nông nghiệp",
    "topic": "nong-nghiep",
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
    ]
  }
];
