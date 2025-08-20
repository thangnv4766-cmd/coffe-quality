const menu = [
  { name: "Espresso Công Bằng", price: 20000 },
  { name: "Latte Lắng Nghe", price: 28000 },
  { name: "Cappuccino Chia Sẻ", price: 30000 },
  { name: "Americano Tôn Trọng", price: 25000 },
  { name: "Mocha Bình Đẳng", price: 32000 },
  { name: "Matcha Latte Bình Tĩnh", price: 32000 },
  { name: "Trà Sữa Công Lý", price: 28000 },
  { name: "Trà Xanh Cân Bằng", price: 25000 },
  { name: "Trà Đào Đồng Hành", price: 30000 },
  { name: "Caramel Kết Nối", price: 32000 },
  { name: "Cold Brew Tự Do", price: 30000 },
  { name: "Brownie Công Lý", price: 20000 },
  { name: "Cheesecake Đồng Hành", price: 25000 },
  { name: "Croissant Chia Sẻ", price: 18000 },
  { name: "Muffin Lắng Nghe", price: 15000 }
];

const promos = [
  { desc: "Anh em vào bếp – Giảm ngay 10%", discount: 0.1 },
  { desc: "Nam kể hoặc viết ra 1 việc nội trợ mình từng làm → giảm 10%", discount: 0.1 },
  { desc: "Đổi vai – Giảm giá mạnh (Nam gọi món, nữ trả tiền) → giảm 20%", discount: 0.2 },
  { desc: "Chia sẻ việc lớn – Nữ kể về một việc ngoài xã hội mình từng làm → giảm 10%", discount: 0.1 },
  { desc: "Nam nữ cùng điểm xuất phát – Cả hai cùng đạt điểm cao → giảm 15%", discount: 0.15 },
  { desc: "Nữ lãnh đạo – Nữ order & chia hóa đơn → giảm 10%", discount: 0.1 },
  { desc: "Nam hóa thân – Nam mặc tạp dề chụp ảnh → giảm 15%", discount: 0.15 },
  { desc: "Nữ kể chuyện ủng hộ nam → giảm 15%", discount: 0.15 }
];

let order = [];

// render menu
const menuList = document.getElementById("menu-list");
menu.forEach((item, idx) => {
  const li = document.createElement("li");
  li.innerHTML = `${item.name} - ${item.price.toLocaleString()}đ 
    <button onclick="addToOrder(${idx})">+</button>`;
  menuList.appendChild(li);
});

// render promos
const promoList = document.getElementById("promo-list");
promos.forEach((p, idx) => {
  const div = document.createElement("div");
  div.innerHTML = `<label><input type="checkbox" value="${p.discount}" /> ${p.desc}</label>`;
  promoList.appendChild(div);
});

function addToOrder(idx) {
  order.push(menu[idx]);
  updateBill();
}

function updateBill() {
  if (order.length === 0) {
    document.getElementById("bill-details").innerText = "Chưa có đơn hàng.";
    return;
  }
  let subtotal = order.reduce((sum, i) => sum + i.price, 0);
  let maxDiscount = 0;
  document.querySelectorAll('#promo-list input:checked').forEach(cb => {
    let d = parseFloat(cb.value);
    if (d > maxDiscount) maxDiscount = d;
  });
  let discountAmount = subtotal * maxDiscount;
  let total = subtotal - discountAmount;

  let details = "Đơn hàng:
";
  order.forEach(i => details += "- " + i.name + ": " + i.price.toLocaleString() + "đ\n");
  details += "\nTạm tính: " + subtotal.toLocaleString() + "đ";
  details += "\nGiảm: -" + discountAmount.toLocaleString() + "đ";
  details += "\nTổng: " + total.toLocaleString() + "đ";

  document.getElementById("bill-details").innerText = details;
}

// handle form
document.getElementById("order-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Cảm ơn " + this.name.value + "! Đặt bàn thành công cho " + this.people.value + " người.");
});
