// VietChannel — dữ liệu bài viết.
// THÊM BÀI MỚI: copy 1 khối {...} trong ARTICLES, đổi các trường theo mẫu.
// Xem HUONG-DAN-THEM-BAI.md. Không cần sửa index.html.
// Trường bắt buộc: id, slug, title, category, topic, region, place, date,
// dateDisplay, excerpt, image, body. Các trường khác có thể để null / [].
const ARTICLES = [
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
