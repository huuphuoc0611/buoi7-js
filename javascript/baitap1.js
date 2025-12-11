let chieuDai, chieuRong, chieuCao;
function kiemTra() {
  do {
    chieuDai = prompt("Nhập chiều dài hình hộp:");
    if (chieuDai <= 0 || isNaN(chieuDai)) {
      alert("Chiều dài không hợp lệ!");
    }
  } while (chieuDai <= 0 || isNaN(chieuDai));
  do {
    chieuRong = prompt("Nhập chiều rộng hình hộp:");
    if (chieuRong <= 0 || isNaN(chieuRong)) {
      alert("Chiều rộng không hợp lệ!");
    }
  } while (chieuRong <= 0 || isNaN(chieuRong));
  do {
    chieuCao = prompt("Nhập chiều cao hình hộp:");
    if (chieuCao <= 0 || isNaN(chieuCao)) {
      alert("Chiều cao không hợp lệ!");
    }
  } while (chieuCao <= 0 || isNaN(chieuCao));
}
kiemTra();

let giaTri; 4
function tinhTheTichHinhHop() {
  giaTri = chieuDai * chieuRong * chieuCao;
  console.log("Thể tích hình hộp là: ", giaTri);
}
tinhTheTichHinhHop();
