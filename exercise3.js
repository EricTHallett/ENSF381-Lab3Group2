// ex3A
    let classRoster = ["Alice", "Tom", "Charlie", "Diana", "Evan"];

    let stringArray = classRoster.toString();

    console.log(stringArray);

    console.log(classRoster);

    classRoster.push("Fiona", "Nancy");

    console.log(classRoster);

    classRoster.shift();

    console.log(classRoster);

    console.log(classRoster.length);

// ex3B
    const classInfo = {
        className: 'ENSF381: Full-Stack Web Development',
        instructor: 'Dr. Smith',
        students: classRoster,
        details: {semester: 'Winter', year: 2025},
        schedule: ['Monday', 'Wednesday', 'Friday']
    }

    classInfo.instructor = 'Dr. Abdellatif';

    console.log(classInfo.className);
    console.log(classInfo.instructor);
    console.log(classInfo.students);

    console.log(classInfo.details.semester);

    console.log(classInfo);

    const {className, students} = classInfo;
    console.log(className);
    console.log(students);

    const {details: {semester, year}} = classInfo;
    console.log(semester);
    console.log(year);

    const [student1, student2, ...remainingStudents] = classRoster;

    console.log(student1);
    console.log(student2);
    console.log(remainingStudents);