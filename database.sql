CREATE DATABASE IF NOT EXISTS vetclinic CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vetclinic;

CREATE TABLE users (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    login    VARCHAR(50)  NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    fio      VARCHAR(100) NOT NULL,
    phone    VARCHAR(20)  NOT NULL,
    email    VARCHAR(100) NOT NULL UNIQUE,
    role     ENUM('user','admin') DEFAULT 'user',
    created  DATETIME DEFAULT NOW()
);

CREATE TABLE doctors (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    specialty  VARCHAR(100) NOT NULL,
    experience INT NOT NULL COMMENT 'Стаж в годах'
);

CREATE TABLE services (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    title    VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price    DECIMAL(10,2) NOT NULL,
    duration INT NOT NULL COMMENT 'Минуты'
);

CREATE TABLE appointments (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT NOT NULL,
    doctor_id  INT NOT NULL,
    service_id INT NOT NULL,
    pet_name   VARCHAR(50)  NOT NULL,
    pet_type   VARCHAR(50)  NOT NULL,
    pet_breed  VARCHAR(100),
    pet_age    INT NOT NULL,
    appt_date  DATE NOT NULL,
    appt_time  TIME NOT NULL,
    complaint  TEXT,
    status     VARCHAR(30) DEFAULT 'Новая',
    created    DATETIME DEFAULT NOW(),
    FOREIGN KEY (user_id)    REFERENCES users(id),
    FOREIGN KEY (doctor_id)  REFERENCES doctors(id),
    FOREIGN KEY (service_id) REFERENCES services(id)
);

INSERT INTO users (login, password, fio, phone, email, role) VALUES
('admin', md5('admin123'), 'Администратор', '+7(999)000-00-00', 'admin@vetclinic.ru', 'admin'),
('testuser', md5('test1234'), 'Иванов Иван Иванович', '+7(900)123-45-67', 'test@mail.ru', 'user');

INSERT INTO doctors (name, specialty, experience) VALUES
('Соколова Анна Петровна',   'Терапевт',   12),
('Морозов Дмитрий Сергеевич','Хирург',      8),
('Лебедева Ольга Ивановна',  'Стоматолог',  5),
('Козлов Артём Николаевич',  'Дерматолог', 10);

INSERT INTO services (title, category, price, duration) VALUES
('Первичный приём',      'Терапия',   800.00,  30),
('Вакцинация',           'Профилакт',1200.00,  20),
('УЗИ',                  'Диагностика',2500.00, 40),
('Хирургическая операция','Хирургия', 8000.00, 120),
('Чистка зубов',         'Стоматология',3500.00,60),
('Анализ крови',         'Диагностика',1500.00, 15);
