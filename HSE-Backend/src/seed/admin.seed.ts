import { DataSource } from 'typeorm';
import { User } from '../modules/user/entities/user.entity';
import * as bcrypt from 'bcrypt';

export async function seedAdmin(dataSource: DataSource): Promise<void> {
  const userRepository = dataSource.getRepository(User);

  const adminEmail = 'admin@example.com';
  const adminPassword = '123456';

  const existingAdmin = await userRepository.findOne({ where: { email: adminEmail } });

  if (existingAdmin) {
    console.log('Admin user already exists');
    return;
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const adminUser = userRepository.create({
    email: adminEmail,
    password: hashedPassword,
    firstName: 'System',
    lastName: 'Administrator',
    role: 'ADMIN',
    isActive: true,
  });

  await userRepository.save(adminUser);
  console.log('Admin user created successfully');
}