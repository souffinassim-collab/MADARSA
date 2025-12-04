import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Students
app.get('/api/students', async (_req, res) => {
  const students = await prisma.student.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(students);
});

app.get('/api/students/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const student = await prisma.student.findUnique({ where: { id } });
  if (!student) return res.status(404).json({ error: 'Not found' });
  res.json(student);
});

app.post('/api/students', async (req, res) => {
  const schema = z.object({ firstName: z.string(), lastName: z.string(), phone: z.string().optional(), guardianName: z.string().optional() });
  const data = schema.parse(req.body);
  const created = await prisma.student.create({ data });
  res.status(201).json(created);
});

app.put('/api/students/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const schema = z.object({ firstName: z.string(), lastName: z.string(), phone: z.string().optional(), guardianName: z.string().optional() });
  const data = schema.parse(req.body);
  const updated = await prisma.student.update({ where: { id }, data });
  res.json(updated);
});

app.delete('/api/students/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.student.delete({ where: { id } });
  res.status(204).send();
});

// Teachers
app.get('/api/teachers', async (_req, res) => {
  const teachers = await prisma.teacher.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(teachers);
});

app.get('/api/teachers/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const teacher = await prisma.teacher.findUnique({ where: { id } });
  if (!teacher) return res.status(404).json({ error: 'Not found' });
  res.json(teacher);
});

app.post('/api/teachers', async (req, res) => {
  const schema = z.object({ firstName: z.string(), lastName: z.string(), phone: z.string().optional() });
  const data = schema.parse(req.body);
  const created = await prisma.teacher.create({ data });
  res.status(201).json(created);
});

app.put('/api/teachers/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const schema = z.object({ firstName: z.string(), lastName: z.string(), phone: z.string().optional() });
  const data = schema.parse(req.body);
  const updated = await prisma.teacher.update({ where: { id }, data });
  res.json(updated);
});

app.delete('/api/teachers/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.teacher.delete({ where: { id } });
  res.status(204).send();
});

// Payments
app.get('/api/payments', async (_req, res) => {
  const payments = await prisma.payment.findMany({ include: { student: true }, orderBy: { paidAt: 'desc' } });
  res.json(payments);
});

app.get('/api/payments/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const payment = await prisma.payment.findUnique({ where: { id }, include: { student: true } });
  if (!payment) return res.status(404).json({ error: 'Not found' });
  res.json(payment);
});

app.post('/api/payments', async (req, res) => {
  const schema = z.object({ studentId: z.number(), amountDZD: z.number(), month: z.number().min(1).max(12), year: z.number(), method: z.enum(['CASH','CARD','TRANSFER']), note: z.string().optional() });
  const payload = schema.parse(req.body);
  const created = await prisma.payment.create({ data: { ...payload, amountDZD: payload.amountDZD } });
  res.status(201).json(created);
});

app.put('/api/payments/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const schema = z.object({ studentId: z.number(), amountDZD: z.number(), month: z.number().min(1).max(12), year: z.number(), method: z.enum(['CASH','CARD','TRANSFER']), note: z.string().optional() });
  const payload = schema.parse(req.body);
  const updated = await prisma.payment.update({ where: { id }, data: { ...payload, amountDZD: payload.amountDZD } });
  res.json(updated);
});

app.delete('/api/payments/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.payment.delete({ where: { id } });
  res.status(204).send();
});

// Attendance
app.get('/api/attendance', async (_req, res) => {
  const list = await prisma.attendance.findMany({ include: { student: true, teacher: true }, orderBy: { date: 'desc' } });
  res.json(list);
});

app.get('/api/attendance/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const attendance = await prisma.attendance.findUnique({ where: { id }, include: { student: true, teacher: true } });
  if (!attendance) return res.status(404).json({ error: 'Not found' });
  res.json(attendance);
});

app.post('/api/attendance', async (req, res) => {
  const schema = z.object({ studentId: z.number(), teacherId: z.number().optional(), status: z.enum(['PRESENT','ABSENT','LATE']), delayMin: z.number().min(0).default(0), date: z.string().optional() });
  const data = schema.parse(req.body);
  const created = await prisma.attendance.create({ data: { ...data, date: data.date ? new Date(data.date) : new Date() } });
  res.status(201).json(created);
});

app.put('/api/attendance/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const schema = z.object({ studentId: z.number(), teacherId: z.number().optional(), status: z.enum(['PRESENT','ABSENT','LATE']), delayMin: z.number().min(0).default(0), date: z.string().optional() });
  const data = schema.parse(req.body);
  const updated = await prisma.attendance.update({ where: { id }, data: { ...data, date: data.date ? new Date(data.date) : new Date() } });
  res.json(updated);
});

app.delete('/api/attendance/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.attendance.delete({ where: { id } });
  res.status(204).send();
});

// Quran Progress
app.get('/api/quran-progress', async (_req, res) => {
  const list = await prisma.quranProgress.findMany({ include: { student: true }, orderBy: { recordedAt: 'desc' } });
  res.json(list);
});

app.get('/api/quran-progress/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const progress = await prisma.quranProgress.findUnique({ where: { id }, include: { student: true } });
  if (!progress) return res.status(404).json({ error: 'Not found' });
  res.json(progress);
});

app.post('/api/quran-progress', async (req, res) => {
  const schema = z.object({ studentId: z.number(), surah: z.string(), fromAyah: z.number().min(1), toAyah: z.number().min(1), notes: z.string().optional() });
  const data = schema.parse(req.body);
  const created = await prisma.quranProgress.create({ data });
  res.status(201).json(created);
});

app.put('/api/quran-progress/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const schema = z.object({ studentId: z.number(), surah: z.string(), fromAyah: z.number().min(1), toAyah: z.number().min(1), notes: z.string().optional() });
  const data = schema.parse(req.body);
  const updated = await prisma.quranProgress.update({ where: { id }, data });
  res.json(updated);
});

app.delete('/api/quran-progress/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.quranProgress.delete({ where: { id } });
  res.status(204).send();
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API listening on :${PORT}`);
});
