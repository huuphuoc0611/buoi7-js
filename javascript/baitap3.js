const nhapSinhVien = () => {
    const ten = prompt("Nhập họ tên:");
    const tuoi = prompt("Nhập tuổi:");
    const diaChi = prompt("Nhập địa chỉ:");
    const sdt = prompt("Nhập số điện thoại:");
    return { ten, tuoi, diaChi, sdt };
};

const xayDungChuoi = sv =>
    `Tên: ${sv.ten}, Tuổi: ${sv.tuoi}, Địa chỉ: ${sv.diaChi}, SĐT: ${sv.sdt}`;

const inDanhSachSV = dsSinhVien =>
    dsSinhVien.forEach(sv => console.log(xayDungChuoi(sv)));

const xapXepDanhSachSV = dsSinhVien =>
    dsSinhVien.sort((a, b) => a.ten.localeCompare(b.ten));

const timSinhVienTheoSDT = (dsSinhVien, sdt) =>
    dsSinhVien.find(sv => sv.sdt === sdt) || null;

const locSinhVienTheoTuoi = (dsSinhVien, tuoiCanTim) =>
    dsSinhVien.filter(sv => Number(sv.tuoi) === Number(tuoiCanTim));

let dsSinhVien = [];

dsSinhVien.push(nhapSinhVien());
dsSinhVien.push(nhapSinhVien());

console.log("=== DANH SÁCH SINH VIÊN ===");
inDanhSachSV(dsSinhVien);

console.log("=== SAU KHI SẮP XẾP (A-Z) ===");
xapXepDanhSachSV(dsSinhVien);
inDanhSachSV(dsSinhVien);

console.log("=== TÌM THEO SỐ ĐIỆN THOẠI ===");
let sv = timSinhVienTheoSDT(dsSinhVien, "0123456789");
console.log(sv || "Không tìm thấy sinh viên");

console.log("=== LỌC SINH VIÊN THEO TUỔI ===");
console.log(locSinhVienTheoTuoi(dsSinhVien, 20));
