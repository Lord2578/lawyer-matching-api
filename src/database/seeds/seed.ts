import { AppDataSource } from '../data-source';
import { Category } from '../../modules/categories/category.entity';
import { Lawyer } from '../../modules/lawyers/lawyer.entity';

// Сідер наповнює БД тестовими даними для перевірки матчингу.
// Запуск: npm run seed
async function seed() {
  await AppDataSource.initialize();
  console.log('Connected to database');

  const categoryRepo = AppDataSource.getRepository(Category);
  const lawyerRepo = AppDataSource.getRepository(Lawyer);

  // Очищаємо таблиці перед сідингом (порядок важливий через FK)
  await AppDataSource.query('TRUNCATE TABLE lawyer_categories CASCADE');
  await AppDataSource.query('TRUNCATE TABLE lawyers RESTART IDENTITY CASCADE');
  await AppDataSource.query('TRUNCATE TABLE categories RESTART IDENTITY CASCADE');
  console.log('Tables cleared');

  // 6 юридичних категорій
  const categories = await categoryRepo.save([
    { name: 'Сімейне право' },
    { name: 'Кримінальне право' },
    { name: 'Корпоративне право' },
    { name: 'Нерухомість' },
    { name: 'Трудове право' },
    { name: 'Інтелектуальна власність' },
  ]);

  const [family, criminal, corporate, realestate, labor, ip] = categories;
  console.log(`Created ${categories.length} categories`);

  // 15 юристів з різними містами, рейтингами та категоріями
  const lawyers = await lawyerRepo.save([
    { name: 'Оксана Ковальчук',   city: 'Київ',    rating: 4.9, categories: [family, labor] },
    { name: 'Андрій Мельник',     city: 'Київ',    rating: 4.8, categories: [criminal, corporate] },
    { name: 'Ірина Бондаренко',   city: 'Київ',    rating: 4.7, categories: [realestate, family] },
    { name: 'Василь Петренко',    city: 'Київ',    rating: 4.5, categories: [corporate, ip] },
    { name: 'Наталія Сидоренко',  city: 'Київ',    rating: 4.2, categories: [labor, family] },
    { name: 'Роман Ткаченко',     city: 'Харків',  rating: 4.9, categories: [criminal, labor] },
    { name: 'Марина Кравченко',   city: 'Харків',  rating: 4.6, categories: [family, realestate] },
    { name: 'Дмитро Захаренко',   city: 'Харків',  rating: 4.3, categories: [corporate, criminal] },
    { name: 'Олена Панасенко',    city: 'Одеса',   rating: 4.8, categories: [realestate, corporate] },
    { name: 'Сергій Литвиненко',  city: 'Одеса',   rating: 4.4, categories: [family, ip] },
    { name: 'Тетяна Гриценко',    city: 'Львів',   rating: 4.7, categories: [ip, corporate] },
    { name: 'Юрій Савченко',      city: 'Львів',   rating: 4.5, categories: [criminal, family] },
    { name: 'Людмила Остапенко',  city: 'Дніпро',  rating: 4.6, categories: [labor, corporate] },
    { name: 'Ігор Харченко',      city: 'Дніпро',  rating: 4.1, categories: [realestate, labor] },
    { name: 'Вікторія Рибаченко', city: null,      rating: 4.8, categories: [ip, family, corporate] },
  ]);

  console.log(`Created ${lawyers.length} lawyers`);
  console.log('\nSeed completed successfully!');
  console.log('\nTest data summary:');
  console.log('  Categories:', categories.map((c) => `${c.id}: ${c.name}`).join(', '));
  console.log('  Cities: Київ (5), Харків (3), Одеса (2), Львів (2), Дніпро (2), online (1)');

  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
