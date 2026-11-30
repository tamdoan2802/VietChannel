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
      "Đọc về tuyến du lịch cộng đồng ở vùng cao Đà Nẵng, nơi nghề đan lát, cồng chiêng và món cá niên góp phần kể câu chuyện địa phương."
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
