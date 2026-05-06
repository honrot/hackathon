'use client';

import { useEffect, useState } from 'react';

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  program: string;
  courses: string[];
}

interface StudentProfile {
  firstName: string;
  lastName: string;
  email: string;
  program: string;
  courses: string[];
  bio: string;
}

export default function EmployersPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [availableCourses, setAvailableCourses] = useState<string[]>([]);

  useEffect(() => {
    const loadStudents = async () => {
      const response = await fetch('/students.json');
      const data: Student[] = await response.json();

      const authData = localStorage.getItem('auth');
      let mergedStudents = data;

      if (authData) {
        try {
          const parsed = JSON.parse(authData) as { studentProfile?: StudentProfile | null };
          if (parsed.studentProfile) {
            mergedStudents = [
              {
                id: 1000,
                firstName: parsed.studentProfile.firstName,
                lastName: parsed.studentProfile.lastName,
                email: parsed.studentProfile.email,
                program: parsed.studentProfile.program,
                courses: parsed.studentProfile.courses,
              },
              ...data,
            ];
          }
        } catch {
          mergedStudents = data;
        }
      }

      setStudents(mergedStudents);
      const courses = Array.from(new Set(mergedStudents.flatMap((student) => student.courses))).sort();
      setAvailableCourses(courses);
    };

    loadStudents();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      const filtered = students.filter((student) =>
        student.courses.includes(selectedCourse)
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  }, [selectedCourse, students]);

  return (
    <main className='mx-auto max-w-7xl px-6 py-10 lg:px-8'>
      <div className='mb-10 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm'>
        <p className='text-sm font-semibold uppercase tracking-[0.2em] text-slate-400'>Employer view</p>
        <h1 className='mt-3 text-4xl font-black tracking-tight text-slate-900'>Student Hiring Directory</h1>
        <p className='mt-4 max-w-3xl text-lg leading-8 text-slate-600'>Browse students by program or course and connect with candidates who match your hiring needs.</p>
      </div>

      <div className='mb-8 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm'>
        <label className='block text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-4'>Filter by course</label>
        <div className='flex flex-wrap gap-3'>
          <button
            onClick={() => setSelectedCourse('')}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              selectedCourse === ''
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Courses
          </button>
          {availableCourses.map((course) => (
            <button
              key={course}
              onClick={() => setSelectedCourse(course)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selectedCourse === course
                  ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {course}
            </button>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
        {filteredStudents.map((student) => (
          <div key={student.id} className='rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg'>
            <h2 className='text-2xl font-bold tracking-tight text-slate-900'>
              {student.firstName} {student.lastName}
            </h2>
            <p className='mt-2 text-sm text-slate-500'>
              {student.program}
            </p>
            <p className='mt-4 text-sm text-slate-600'>
              <span className='font-semibold text-slate-900'>Email:</span>{' '}
              <a href={`mailto:${student.email}`} className='text-blue-700 hover:underline'>{student.email}</a>
            </p>
            <div className='mt-5'>
              <strong className='mb-3 block text-sm uppercase tracking-[0.2em] text-slate-400'>Courses</strong>
              <div className='flex flex-wrap gap-2'>
                {student.courses.map((course) => (
                  <span
                    key={course}
                    className='rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700'
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <div className='py-12 text-center'>
          <p className='text-lg text-slate-600'>No students found for the selected course.</p>
        </div>
      )}

      <div className='mt-8 text-sm text-slate-500'>
        <p>Showing {filteredStudents.length} student(s)</p>
      </div>
    </main>
  );
}
