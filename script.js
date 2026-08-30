// سلة المشتريات
let cart = [];

// الضبط التلقائي لمستوى صوت الموسيقى (15% صوت خفيف جداً وهادئ للتركيز)
window.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bgAudio');
    if (audio) {
        audio.volume = 0.15;
        
        // تشغيل الموسيقى بمجرد أول ضغطة للمستخدم لتجنب حظر المتصفحات
        document.body.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().catch(() => {});
            }
        }, { once: true });
    }
});

// إيقاف وتشغيل الموسيقى
const musicBtn = document.getElementById('musicToggle');
if (musicBtn) {
    musicBtn.addEventListener('click', () => {
        const audio = document.getElementById('bgAudio');
        const icon = musicBtn.querySelector('i');
        
        if (audio.paused) {
            audio.play();
            icon.className = 'fas fa-volume-up';
        } else {
            audio.pause();
            icon.className = 'fas fa-volume-mute';
        }
    });
}

// إضافة منتج إلى السلة مع حفظ المقاس المحدد
function addToCart(productName, price, buttonElement) {
    const card = buttonElement.closest('.product-card');
    const sizeSelect = card.querySelector('.size-select');
    const selectedSize = sizeSelect.value;

    cart.push({
        name: productName,
        price: price,
        size: selectedSize
    });

    updateCartUI();

    // تأثير لتأكيد الإضافة على الزر
    buttonElement.textContent = '✓ تم الإضافة!';
    buttonElement.style.backgroundColor = '#27ae60';
    
    setTimeout(() => {
        buttonElement.innerHTML = '<i class="fas fa-cart-plus"></i> إضافة إلى السلة';
        buttonElement.style.backgroundColor = '';
    }, 1200);
}

// تحديث واجهة السلة والعداد
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItemsContainer = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');

    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">السلة فارغة حالياً</p>';
        totalAmount.textContent = '0 ج.م';
        return;
    }

    let itemsHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        itemsHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong> <small>(${item.size})</small>
                    <br>
                    <span style="color: #7f8c8d; font-size: 0.85rem;">${item.price} ج.م</span>
                </div>
                <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#e74c3c; cursor:pointer;">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = itemsHTML;
    totalAmount.textContent = total + ' ج.م';
}

// حذف عنصر من السلة
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// فتح/إغلاق نافذة السلة
function toggleCartModal() {
    const modal = document.getElementById('cartModal');
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

// إتمام الطلب (تجريبي)
function checkout() {
    if (cart.length === 0) {
        alert('السلة فارغة!');
        return;
    }
    alert('تم تجربة إتمام الطلب بنجاح! 🎉');
    cart = [];
    updateCartUI();
    toggleCartModal();
}