// Java basics: a short video course. Same format as cpp_revision.js.
// Watch top to bottom. `minutes` is the video's length on YouTube.

const javaRevisionParts = [
  {
    title: 'Java Basics',
    icon: 'fa-mug-hot',
    videos: [
      { id: 'eIrMbAQSU34', title: 'Java Full Course for Beginners', channel: 'Programming with Mosh', minutes: 150, must: true,
        focus: 'Setup, types, strings, arrays, input, if and loops. If you know C or C++, play the loops at 1.5x.' },
      { id: 'P-_Nzi_mCRo', title: 'The main Method Explained', channel: 'Coding with John', minutes: 7, must: false,
        focus: 'What every word in public static void main(String[] args) means.' },
      { id: '-Y67pdWHr9Y', title: 'Static vs Non-Static', channel: 'Coding with John', minutes: 11, must: true,
        focus: 'Why main cannot call a normal method without an object.' },
      { id: '-5NC5_sI-vQ', title: 'Java Is Always Pass by Value', channel: 'Coding with John', minutes: 5, must: true,
        focus: 'Why a method can change your array but not your int. There is no & like in C++.' },
      { id: 'Bj9Mx_Lx3q4', title: 'Strings Are Immutable', channel: 'Coding with John', minutes: 7, must: true,
        focus: 'Adding to a String in a loop makes a new String each time. Use StringBuilder instead.' },
      { id: 'AoUVdLWLFQw', title: '.equals() vs ==', channel: 'Coding with John', minutes: 9, must: true,
        focus: 'Compare Strings with equals(). Using == is the most common beginner bug.' },
      { id: '2K1AvuJjwmk', title: 'Why 200 is not 200 in Java', channel: 'Coding with John', minutes: 9, must: false,
        focus: 'Two Integer objects compared with == can be false. This breaks LeetCode answers with a List or Map.' }
    ]
  },
  {
    title: 'Collections for DSA',
    icon: 'fa-cubes',
    videos: [
      { id: 'NbYgm0r7u6o', title: 'Array vs ArrayList', channel: 'Coding with John', minutes: 18, must: true,
        focus: 'ArrayList is the vector of Java: add, get, set, remove, size.' },
      { id: 'VE_AAUxTUCY', title: 'Java Collections Framework in 3 Hours', channel: 'Riddhi Dutta', minutes: 176, must: true,
        focus: 'The STL of Java, made for DSA: List, Stack, Queue, PriorityQueue, Set and Map. Watch it in 3 or 4 sittings and type the examples.' },
      { id: 'H62Jfv1DJlU', title: 'Map and HashMap', channel: 'Coding with John', minutes: 10, must: true,
        focus: 'Counting with a HashMap. You need it from the very first Two Sum type question.' },
      { id: 'QvHBHuuddYk', title: 'Set and HashSet', channel: 'Coding with John', minutes: 21, must: false,
        focus: 'Finding duplicates and checking "have I seen this before?".' },
      { id: '5dscMs2hnDI', title: 'LinkedList vs ArrayList', channel: 'Coding with John', minutes: 12, must: false,
        focus: 'Which one is fast for what. A common interview question.' },
      { id: 'tj5sLSFjVj4', title: 'Lambda Expressions', channel: 'Coding with John', minutes: 13, must: true,
        focus: 'The short (a, b) -> ... functions you pass to sort and PriorityQueue.' },
      { id: 'K1iu1kXkVoA', title: 'Generics', channel: 'Coding with John', minutes: 18, must: false,
        focus: 'What the <Integer> in List<Integer> means. Same idea as C++ templates.' }
    ]
  },
  {
    title: 'OOP',
    icon: 'fa-sitemap',
    videos: [
      { id: 'DYbi93vuSaU', title: 'Object Oriented Programming in 10 Minutes', channel: 'Bro Code', minutes: 10, must: true,
        focus: 'Your first class: fields, methods and creating objects with new.' },
      { id: 'pgBk8HC7jbU', title: 'Constructors', channel: 'Coding with John', minutes: 8, must: true,
        focus: 'Giving an object its values. You write one for every ListNode and TreeNode.' },
      { id: 'ETLHbHenW44', title: 'The this Keyword', channel: 'Coding with John', minutes: 8, must: false,
        focus: 'this.val = val, the line you see in every Node class.' },
      { id: 'OjrR_C_UPjc', title: 'Getters and Setters', channel: 'Bro Code', minutes: 10, must: true,
        focus: 'Encapsulation: private fields, and who may change them.' },
      { id: 'GTP5lVEKXaU', title: 'Inheritance in 9 Minutes', channel: 'Bro Code', minutes: 9, must: true,
        focus: 'extends, and what a child class gets from its parent.' },
      { id: 'Qb_NUn0TSAU', title: 'The super Keyword', channel: 'Coding with John', minutes: 12, must: false,
        focus: 'Calling the constructor and methods of the parent class.' },
      { id: 'jhDUxynEQRI', title: 'Polymorphism in 7 Minutes', channel: 'Coding with John', minutes: 7, must: true,
        focus: 'One variable type, many behaviours. Asked in almost every Java interview.' },
      { id: 'HvPlEJ3LHgE', title: 'Abstract Classes in 7 Minutes', channel: 'Coding with John', minutes: 7, must: true,
        focus: 'Abstract class vs interface, another favourite interview question.' },
      { id: 'c2sTQk9opO8', title: 'Interfaces in 6 Minutes', channel: 'Bro Code', minutes: 6, must: true,
        focus: 'implements, and why List is an interface and ArrayList is a class.' }
    ]
  },
  {
    title: 'Errors and Memory',
    icon: 'fa-memory',
    videos: [
      { id: 'lm72_HCd17s', title: 'Null Pointer Exceptions', channel: 'Coding with John', minutes: 14, must: true,
        focus: 'What the error means and how to fix it. You will meet it in linked lists and trees.' },
      { id: 'bCPClyGsVhc', title: 'Checked vs Unchecked Exceptions', channel: 'Coding with John', minutes: 10, must: true,
        focus: 'try, catch and throws, and the difference interviewers ask for.' },
      { id: 'KctLuhwFEQ8', title: 'JVM, JRE and JDK in 5 Minutes', channel: 'Coding with John', minutes: 5, must: true,
        focus: 'Often the first Java question in an interview.' },
      { id: 'Mlbyft_MFYM', title: 'Garbage Collection', channel: 'Coding with John', minutes: 9, must: false,
        focus: 'Why Java has new but no delete.' }
    ]
  }
];

window.javaRevision = createVideoCourse('java', javaRevisionParts, 'java_revision_done_v1');
