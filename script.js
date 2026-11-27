
        document.querySelectorAll('.service-card').forEach(c => {
            c.style.transition = "all 0.4s ease"; c.style.cursor = "pointer";
            c.addEventListener('click', () => {
                const p = c.querySelector('.price-text');
                if (p && !c.classList.contains('act')) {
                    c.classList.add('act'); const n = parseFloat(p.textContent.replace(/[^\d.]/g, ''));
                    p.textContent = `Акция: ${(n * 0.8).toFixed(2)} BYN`;
                    c.style.boxShadow = "0 0 20px #00ff88"; c.style.borderColor = "#00ff88"; c.style.transform = "translateY(-5px)";
                }
            });
        });

        const revContainer = document.getElementById('reviews-container');
        const ratNum = document.getElementById('rating-num');
        let initialReviews = [
            { name: "Дмитрий К.", stars: 5, text: "Лучшее СТО в Бобруйске! Заменили подвеску за пару часов, цена порадовала." },
            { name: "Ольга В.", stars: 5, text: "Делала компьютерную диагностику. Быстро нашли проблему с датчиком, честный сервис." }
        ];
        
        function renderReviews() {
            revContainer.innerHTML = ""; let total = 0;
            initialReviews.forEach(r => {
                total += r.stars; const div = document.createElement('div');
                div.style.cssText = "background:rgb(60,59,59); padding:15px; border-radius:10px; border-left:5px solid blueviolet; transition: 0.5s; opacity:0; transform:translateY(10px);";
                div.innerHTML = `<b style="color:#00ff88">${r.name}</b> <span style="color:gold">${"⭐".repeat(r.stars)}</span><p style="margin:5px 0 0 0; color:#ddd;">${r.text}</p>`;
                revContainer.appendChild(div); setTimeout(() => { div.style.opacity = "1"; div.style.transform = "translateY(0)"; }, 50);
            });
            ratNum.textContent = (total / initialReviews.length).toFixed(1);
        }
        renderReviews();

        document.getElementById('add-rev-btn').addEventListener('click', () => {
            const nameInp = document.getElementById('rev-name'), textInp = document.getElementById('rev-text'), starsSel = document.getElementById('rev-stars');
            if (!nameInp.value.trim() || !textInp.value.trim()) return alert("Заполните имя и текст отзыва!");
            initialReviews.unshift({ name: nameInp.value, stars: parseInt(starsSel.value), text: textInp.value });
            renderReviews(); nameInp.value = ""; textInp.value = "";
        });