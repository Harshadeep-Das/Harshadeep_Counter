let counterValue = 0;
        const counterElement = document.getElementById('counter');
        const incrementBtn = document.getElementById('increment');
        const decrementBtn = document.getElementById('decrement');
        const resetBtn = document.getElementById('reset');

        function updateCounter() {
            counterElement.textContent = counterValue;
            counterElement.classList.add('counter-animation');
            setTimeout(() => {
                counterElement.classList.remove('counter-animation');
            }, 300);
        }

        incrementBtn.addEventListener('click', () => {
            counterValue++;
            updateCounter();
        });

        decrementBtn.addEventListener('click', () => {
            counterValue--;
            updateCounter();
        });

        resetBtn.addEventListener('click', () => {
            counterValue = 0;
            updateCounter();
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') {
                counterValue++;
                updateCounter();
                incrementBtn.classList.add('active');
                setTimeout(() => incrementBtn.classList.remove('active'), 200);
            } else if (e.key === 'ArrowDown') {
                counterValue--;
                updateCounter();
                decrementBtn.classList.add('active');
                setTimeout(() => decrementBtn.classList.remove('active'), 200);
            } else if (e.key === 'r' || e.key === 'R') {
                counterValue = 0;
                updateCounter();
                resetBtn.classList.add('active');
                setTimeout(() => resetBtn.classList.remove('active'), 200);
            }
        });