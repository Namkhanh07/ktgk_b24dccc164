import { Post } from './type/post';

export const initialPosts: Post[] = [
  {
    id: 'p1',
    title: 'Top 5 cầu thủ xuất sắc nhất thế giới năm 2025',
    author: 'Nguyễn Hưng',
    thumbnail: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=800&q=60',
    content: 'Năm 2025 đánh dấu sự thống trị của những siêu sao bóng đá hàng đầu. Trong danh sách này, ta không thể bỏ qua Mbappé, Haaland, Bellingham, Vinicius Jr, và Kevin De Bruyne. Họ không chỉ ghi dấu bằng bàn thắng mà còn bằng phong cách thi đấu đậm chất kỹ thuật và sáng tạo. Mbappé tiếp tục thể hiện tốc độ và khả năng dứt điểm sắc bén, trong khi Haaland là cỗ máy săn bàn hoàn hảo. De Bruyne vẫn là ông vua kiến tạo với tầm nhìn siêu hạng. Bellingham và Vinicius Jr cũng nổi bật nhờ phong độ ổn định ở Real Madrid...',
    category: 'Thể thao',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'p2',
    title: 'VAR trong bóng đá: Cứu tinh hay thảm họa?',
    author: 'Trần Minh',
    thumbnail: 'https://images.unsplash.com/photo-1607049511678-0e6d0ef1b9ad?auto=format&fit=crop&w=800&q=60',
    content: 'VAR (Video Assistant Referee) được kỳ vọng mang lại sự công bằng cho bóng đá hiện đại. Tuy nhiên, sau nhiều năm áp dụng, nó vẫn gây ra nhiều tranh cãi. Một số tình huống VAR can thiệp quá chi tiết khiến trận đấu bị gián đoạn, làm mất đi cảm xúc tự nhiên của người hâm mộ. Dù vậy, VAR cũng giúp ngăn chặn nhiều sai lầm nghiêm trọng. Có lẽ, vấn đề không nằm ở công nghệ mà là ở cách sử dụng – sự linh hoạt và hiểu biết luật của trọng tài mới là yếu tố quyết định...',
    category: 'Thể thao',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'p3',
    title: 'Hành trình kỳ diệu của U23 Việt Nam tại SEA Games',
    author: 'Lê Hoàng',
    thumbnail: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=60',
    content: 'Đội tuyển U23 Việt Nam đã có hành trình đầy cảm xúc tại SEA Games năm nay. Dưới sự dẫn dắt của HLV trẻ, các cầu thủ trẻ đã thể hiện tinh thần chiến đấu ngoan cường và lối chơi kỷ luật. Những chiến thắng trước Indonesia và Thái Lan đã đưa Việt Nam vào trận chung kết một cách thuyết phục. Dù kết quả cuối cùng ra sao, tinh thần của các cầu thủ trẻ xứng đáng nhận được sự khen ngợi. Bóng đá Việt Nam đang có một thế hệ mới đầy triển vọng...',
    category: 'Thể thao',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'p4',
title: 'Chiến thuật pressing toàn sân – vũ khí của bóng đá hiện đại',
    author: 'Phạm Long',
    thumbnail: 'https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=800&q=60',
    content: 'Pressing toàn sân là chiến thuật phổ biến trong bóng đá hiện đại. Nó yêu cầu các cầu thủ liên tục di chuyển, áp sát đối thủ ngay khi mất bóng để giành lại quyền kiểm soát. Chiến thuật này được áp dụng thành công bởi các CLB lớn như Liverpool của Jurgen Klopp hay Man City của Pep Guardiola. Tuy nhiên, pressing đòi hỏi thể lực, sự gắn kết và khả năng đọc tình huống nhanh của từng cầu thủ. Khi vận hành tốt, đây là vũ khí giúp đội bóng kiểm soát thế trận và tạo sức ép cực lớn...',
    category: 'Công nghệ', // hoặc Thể thao, tùy ý
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'p5',
    title: 'Lionel Messi và chương cuối cùng trong sự nghiệp huyền thoại',
    author: 'Đỗ Trung',
    thumbnail: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45?auto=format&fit=crop&w=800&q=60',
    content: 'Lionel Messi, người được xem là cầu thủ vĩ đại nhất mọi thời đại, đang bước vào chương cuối cùng trong sự nghiệp. Sau khi rời PSG để sang Mỹ thi đấu, anh vẫn giữ được phong độ đỉnh cao trong màu áo Inter Miami. Dù giải MLS không khốc liệt như châu Âu, Messi vẫn thu hút hàng triệu người hâm mộ đến sân. Bên cạnh đó, anh còn truyền cảm hứng cho thế hệ trẻ – những người mơ ước một ngày được như thần tượng của mình. Di sản mà Messi để lại không chỉ là những bàn thắng mà còn là tinh thần bóng đá đẹp...',
    category: 'Đời sống',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
  {
    id: 'p6',
    title: 'Tương lai bóng đá Việt Nam sau V-League 2025',
    author: 'Ngô Quang',
    thumbnail: 'https://images.unsplash.com/photo-1597645587822-e99fa5d45d25?auto=format&fit=crop&w=800&q=60',
    content: 'Mùa giải V-League 2025 khép lại với nhiều bất ngờ thú vị. Các đội bóng như Hà Nội FC, Công An Hà Nội và Viettel vẫn duy trì vị thế top đầu, nhưng sự vươn lên mạnh mẽ của CLB Bình Định hay Nam Định đã tạo ra sức hấp dẫn lớn. Nhiều cầu thủ trẻ được trao cơ hội và thể hiện tiềm năng đáng kinh ngạc. Với chiến lược đầu tư đúng đắn và sự phát triển của các học viện bóng đá, tương lai của bóng đá Việt Nam hứa hẹn rất sáng lạn...',
    category: 'Thể thao',
    createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
  }
];
