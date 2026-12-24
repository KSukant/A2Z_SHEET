// C++ Revision: a short video course for someone who already knows C.
// Watch top to bottom. `minutes` is the video's length on YouTube.

const cppRevisionParts = [
  {
    title: 'From C to C++',
    icon: 'fa-right-left',
    videos: [
      { id: 'EAR7De6Goz4', title: 'C++ Basics in One Shot', channel: 'take U forward', minutes: 86, must: true,
        focus: 'You know loops, if and arrays from C, so play those parts fast. Slow down at cin / cout, string and pass by reference.' },
      { id: 'IzoFn3dfsPA', title: 'References in C++', channel: 'The Cherno', minutes: 10, must: true,
        focus: 'What int& does, and why vector<int>& avoids copying the whole array into a function.' },
      { id: 'ijIxcB9qjaU', title: 'How Strings Work in C++', channel: 'The Cherno', minutes: 19, must: true,
        focus: 'std::string instead of char[]: joining with +, size(), find() and comparing with ==.' },
      { id: '2vOPEuiGXVo', title: 'The "auto" Keyword', channel: 'The Cherno', minutes: 17, must: false,
        focus: 'When auto helps (iterators, map loops) and when it hides too much.' }
    ]
  },
  {
    title: 'STL for DSA',
    icon: 'fa-cubes',
    videos: [
      { id: 'FPu9Uld7W-E', title: 'Time and Space Complexity', channel: 'take U forward', minutes: 35, must: true,
        focus: 'Count steps before you code, so you know if a solution will pass.' },
      { id: 'RRVYpIET_RU', title: 'Complete C++ STL in 1 Video', channel: 'take U forward', minutes: 67, must: true,
        focus: 'vector, pair, stack, queue, priority_queue, set, map, unordered_map. Type every example yourself.' },
      { id: 'b1KahH2cxnE', title: 'C++ STL Functions You MUST Know for DSA', channel: 'take U forward', minutes: 75, must: true,
        focus: 'The ready-made functions that save you from writing loops by hand.' },
      { id: 'x0uUKWJzSO4', title: 'Sorting in C++', channel: 'The Cherno', minutes: 6, must: true,
        focus: 'std::sort with your own compare rule.' },
      { id: 'mWgmBBz0y8c', title: 'Lambdas in C++', channel: 'The Cherno', minutes: 11, must: true,
        focus: 'The short [](a, b) { ... } functions you pass to sort.' },
      { id: 'PocJ5jXv8No', title: 'Dynamic Arrays (std::vector)', channel: 'The Cherno', minutes: 14, must: false,
        focus: 'How a vector grows in memory, compared with a fixed C array.' }
    ]
  },
  {
    title: 'Memory',
    icon: 'fa-memory',
    videos: [
      { id: 'DTxHyVn0ODg', title: 'Pointers in C++', channel: 'The Cherno', minutes: 16, must: false,
        focus: 'Quick refresh. Same idea as C, and linked lists and trees depend on it.' },
      { id: 'wJ1L2nSIV1s', title: 'Stack vs Heap Memory', channel: 'The Cherno', minutes: 19, must: false,
        focus: 'Where a local variable lives and where a new node lives.' },
      { id: 'NUZdUSqsCs4', title: 'The new Keyword', channel: 'The Cherno', minutes: 10, must: true,
        focus: 'new / delete instead of malloc / free. You need it for every ListNode and TreeNode.' },
      { id: 'UOB7-B2MfwA', title: 'Smart Pointers', channel: 'The Cherno', minutes: 11, must: false,
        focus: 'unique_ptr and shared_ptr. Asked in interviews, rarely needed on LeetCode.' }
    ]
  },
  {
    title: 'OOP',
    icon: 'fa-sitemap',
    videos: [
      { id: 'wN0x9eZLix4', title: 'Object Oriented Programming (OOP) in C++ Course', channel: 'freeCodeCamp.org', minutes: 90, must: true,
        focus: 'The biggest thing C does not have: classes, constructors, access modifiers and the four pillars.' },
      { id: 'oIV2KchSyGQ', title: 'Virtual Functions', channel: 'The Cherno', minutes: 6, must: true,
        focus: 'How a base class pointer calls the right child function. A common interview question.' },
      { id: 'BvR1Pgzzr38', title: 'Copying and Copy Constructors', channel: 'The Cherno', minutes: 20, must: false,
        focus: 'Shallow copy vs deep copy, and what goes wrong with raw pointers.' },
      { id: 'mS9755gF66w', title: 'Operator Overloading', channel: 'The Cherno', minutes: 12, must: false,
        focus: 'Writing your own + or < for a class or struct.' },
      { id: 'I-hZkUa9mIs', title: 'Templates in C++', channel: 'The Cherno', minutes: 17, must: false,
        focus: 'What the <int> in vector<int> really means.' }
    ]
  }
];

window.cppRevision = createVideoCourse('cpp', cppRevisionParts, 'cpp_revision_done_v1');
