function bruteForcePassword() {
    const startTime = Date.now();
    let iterations = 0;
    let attempts = 0;
    
    // Искомый пароль (можно изменить на любой другой)
    const targetPassword = [4, 9, 7, 0];
    
    console.log(`Начинаем подбор пароля: ${targetPassword.join('')}`);
    console.log('──────────────────────────────────────────────');
    
    // Bruteforce по всем возможным комбинациям
    for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
            for (let c = 0; c <= 9; c++) {
                for (let d = 0; d <= 9; d++) {
                    iterations++;
                    attempts++;
                    
                    const currentAttempt = [a, b, c, d];
                    
                    // Проверяем совпадение
                    if (a === targetPassword[0] && 
                        b === targetPassword[1] && 
                        c === targetPassword[2] && 
                        d === targetPassword[3]) {
                        
                        const endTime = Date.now();
                        const timeTaken = (endTime - startTime) / 1000;
                        
                        console.log('✅ ЗАМОК ОТКРЫТ!');
                        console.log(`🔓 Найден пароль: ${currentAttempt.join('')}`);
                        console.log(`🔄 Сделано попыток: ${attempts}`);
                        console.log(`⚡ Итераций: ${iterations}`);
                        console.log(`⏱️  Время подбора: ${timeTaken} секунд`);
                        
                        return {
                            password: currentAttempt.join(''),
                            attempts: attempts,
                            iterations: iterations,
                            time: timeTaken
                        };
                    }
                    
                    // Выводим прогресс каждые 1000 попыток
                    if (attempts % 1000 === 0) {
                        console.log(`Попытка #${attempts}: ${currentAttempt.join('')}`);
                    }
                }
            }
        }
    }
    
    return null;
}

// Более эффективная версия с проверкой по одной цифре
function smartBruteForce() {
    const startTime = Date.now();
    let iterations = 0;
    let attempts = 0;
    
    const targetPassword = [4, 9, 7, 0];
    const foundPassword = [null, null, null, null];
    
    console.log(`Умный подбор пароля: ${targetPassword.join('')}`);
    console.log('──────────────────────────────────────────────');
    
    // Подбираем каждую цифру отдельно
    for (let position = 0; position < 4; position++) {
        console.log(`\n🔍 Подбираем ${position + 1}-ю цифру...`);
        
        for (let digit = 0; digit <= 9; digit++) {
            iterations++;
            attempts++;
            
            // Проверяем текущую цифру
            if (digit === targetPassword[position]) {
                foundPassword[position] = digit;
                console.log(`✅ Найдена ${position + 1}-я цифра: ${digit}`);
                console.log(`Текущее состояние: ${foundPassword.map(d => d !== null ? d : 'X').join('')}`);
                break;
            }
            
            if (attempts % 5 === 0) {
                console.log(`Проверяем цифру ${digit} на позиции ${position + 1}`);
            }
        }
    }
    
    const endTime = Date.now();
    const timeTaken = (endTime - startTime) / 1000;
    
    console.log('\n🎉 ЗАМОК ОТКРЫТ!');
    console.log(`🔓 Пароль: ${foundPassword.join('')}`);
    console.log(`🔄 Попыток: ${attempts}`);
    console.log(`⚡ Итераций: ${iterations}`);
    console.log(`⏱️  Время: ${timeTaken} секунд`);
    
    return {
        password: foundPassword.join(''),
        attempts: attempts,
        iterations: iterations,
        time: timeTaken
    };
}

// Запуск подбора
console.log('=== ПРОСТОЙ BRUTE-FORCE (полный перебор) ===');
const result1 = bruteForcePassword();

console.log('\n' + '='.repeat(50));
console.log('=== УМНЫЙ ПОДБОР (по цифрам) ===');
const result2 = smartBruteForce();

console.log('\n' + '='.repeat(50));
console.log('📊 СРАВНЕНИЕ МЕТОДОВ:');
console.log(`Полный перебор: ${result1.attempts} попыток`);
console.log(`Умный подбор: ${result2.attempts} попыток`);
console.log(`Эффективность: ${Math.round((result2.attempts / result1.attempts) * 100)}%`);