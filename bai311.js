let tienVay = parseFloat(prompt("Nhap so tien vay (trieu dong): "));
let laiSuat = parseFloat(prompt("Nhap lai suat (%/nam): "));
let soNam = parseInt(prompt("Nhap so nam vay: "));
if (isNaN(tienVay) || isNaN(laiSuat) || isNaN(soNam) || tienVay <= 0 || laiSuat <= 0 || soNam <= 0) {
    alert("Khong hop le!");
} else {
    let tienLaiMotNam = tienVay * (laiSuat / 100);
    let tongTienPhaiTra = tienVay + (tienLaiMotNam * soNam);
    alert("Tien lai moi nam: " + tienLaiMotNam + " trieu dong\nTong so tien phai tra sau " + soNam + " nam la: " + tongTienPhaiTra + " trieu dong");
}