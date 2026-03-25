let foods = {
    plainBurger: {
        name: 'GEMBURGER',
        price: 10000,
        amount: 0,
        kcall: 400,
        get All_sum() {
            return this.price * this.amount
        },
        get All_kcall() {
            return this.kcall * this.amount
        }
    },
    freshBurger: {
        name: 'GEMBURGER FRESH',
        price: 20500,
        amount: 0,
        kcall: 700,
        get All_sum() {
            return this.price * this.amount
        },
        get All_kcall() {
            return this.kcall * this.amount
        }
    },
    freshCombo: {
        name: 'FRESH COMBO',
        price: 31900,
        amount: 0,
        kcall: 1000,
        get All_sum() {
            return this.price * this.amount
        },
        get All_kcall() {
            return this.kcall * this.amount
        }
    }
}

let btn = [...document.querySelectorAll('.main__product-btn')]
// console.log(btn);
for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener('click', function () {
        // console.log(this);
        preporty(this)
    })
}

function preporty(item) {
    let parent = item.closest('.main__product');
    let parentId = parent.getAttribute('id');
    let sybol = item.getAttribute('data-symbol');
    let praductNum = parent.querySelector('.main__product-num');
    let praductPrice = parent.querySelector('.main__product-price span');
    let praductKcall = parent.querySelector('.main__product-kcall span');

    let count = foods[parentId].amount;

    if (sybol == '+') {
        count++
    } else if (sybol == '-' && count > 0) {
        count--
    }
    foods[parentId].amount = count;
    praductNum.textContent = count;
    praductPrice.textContent = foods[parentId].All_sum;
    praductKcall.textContent = foods[parentId].All_kcall;
}

let header__time = document.querySelector(".header__timer-extra");

let a = 0;

function daraja() {
    if (a < 80) {
        a++
        header__time.textContent = a;
        setTimeout(daraja, 100);
    } else if (a < 90) {
        a++
        header__time.textContent = a;
        setTimeout(daraja, 400);
    } else if (a < 95) {
        a++
        header__time.textContent = a;
        setTimeout(daraja, 700);
    } else if (a < 100) {
        a++
        header__time.textContent = a;
        setTimeout(daraja, 1000);
    } else {
        header__time.textContent = a;
        clearTimeout();
    }
}
daraja()