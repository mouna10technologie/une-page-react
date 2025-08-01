import Footer from "./Footer";
import CardContainer from "./CardContainer";
import Header from "./Header";
import "./App.css";
function App() {
  let Box = [
    {
      image:
        "https://www.buzzwebzine.fr/wp-content/uploads/2016/01/univers.jpg",
      titre: "univers 1",
    },

    {
      image:
        "https://tse4.mm.bing.net/th/id/OIP.oJ_8NKd6rhtIrSr-8w2k6QHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3",
      titre: "terre",
    },

    {
      image: "https://fullhdoboi.ru/wp-content/uploads/_ph/9/201683824.jpg",
      titre: " image univers 2",
    },
    {
      image:
        "https://th.bing.com/th/id/R.cf03fc758781eaeeb1e427fcd9dda808?rik=S7m1I2y5DeGEhA&riu=http%3a%2f%2fidata.over-blog.com%2f3%2f64%2f73%2f22%2funiversplank.jpg&ehk=R8hNibfAclMJQt8nSFfFA8x3YTQWNO801oZIeaSXqKM%3d&risl=&pid=ImgRaw&r=0",
      titre: "image univers 3",
    },

    {
      image:
        "https://th.bing.com/th/id/R.8ed4bd105f12ce96234d0e3d5844c0fb?rik=oP2KDUwTteuhXQ&riu=http%3a%2f%2fwww.courrierinternational.com%2fsites%2fci_master%2ffiles%2fstyles%2fimage_original_1280%2fpublic%2fassets%2fimages%2funivers-hexagon.jpg%3fitok%3dbwIu6alT&ehk=wxNKjJcZMAhu%2fxa06d%2bVcF2IC77bfHL96RTgWVlXpuo%3d&risl=&pid=ImgRaw&r=0",
      titre: "terre",
    },

    {
      image:
        "https://tse4.mm.bing.net/th/id/OIP.R0xw334L4KRl_H8oyC_eggHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      titre: "univers 2",
    },
  ];
  return (
    <>
      <Header />
      <CardContainer cartes={Box} />
      <Footer />
    </>
  );
}
export default App;
