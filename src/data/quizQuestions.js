export const QUIZ_BANK = {
  python: {
    easy: [
      {
        q: "Which keyword is used to define a function in Python?",
        options: ["func", "define", "def", "lambda"],
        ans: 2,
      },
      {
        q: "What is the output type of input() in Python?",
        options: ["int", "float", "string", "bool"],
        ans: 2,
      },
    ],
    medium: [
      {
        q: "What does list.sort() return?",
        options: ["New sorted list", "None", "Sorted iterator", "Boolean"],
        ans: 1,
      },
      {
        q: "Which module is used for regular expressions?",
        options: ["regex", "re", "pyre", "match"],
        ans: 1,
      },
    ],
    hard: [
      {
        q: "What is the time complexity of dictionary lookup in average case?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
        ans: 2,
      },
    ],
  },

  dsa: {
    easy: [
      {
        q: "Which data structure uses FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        ans: 1,
      },
      {
        q: "Binary search works on:",
        options: ["Sorted array", "Unsorted array", "Linked list only", "Tree only"],
        ans: 0,
      },
    ],
    medium: [
      {
        q: "Time complexity of merge sort?",
        options: ["O(n^2)", "O(n log n)", "O(log n)", "O(n)"],
        ans: 1,
      },
    ],
    hard: [
      {
        q: "In worst case, quicksort becomes:",
        options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
        ans: 2,
      },
    ],
  },

  dbms: {
    easy: [
      {
        q: "SQL stands for:",
        options: ["Structured Query Language", "Simple Query Logic", "System Query Layer", "Sequence Query Language"],
        ans: 0,
      },
    ],
    medium: [
      {
        q: "Which normal form removes partial dependency?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        ans: 1,
      },
    ],
    hard: [
      {
        q: "Indexing improves performance by:",
        options: ["Adding redundancy", "Reducing disk I/O", "Increasing table size", "Removing joins"],
        ans: 1,
      },
    ],
  },

  os: {
    easy: [
      {
        q: "CPU scheduling is used for:",
        options: ["Memory allocation", "Process selection", "Disk formatting", "Cache cleaning"],
        ans: 1,
      },
    ],
    medium: [
      {
        q: "Deadlock requires:",
        options: ["Mutual exclusion", "Preemption", "No waiting", "All false"],
        ans: 0,
      },
    ],
    hard: [
      {
        q: "Paging solves:",
        options: ["External fragmentation", "Internal fragmentation", "Deadlock", "CPU scheduling"],
        ans: 0,
      },
    ],
  },

  aptitude: {
    easy: [
      {
        q: "If 5x = 20, x = ?",
        options: ["2", "3", "4", "5"],
        ans: 2,
      },
    ],
    medium: [
      {
        q: "Train 120m long passes pole in 6 sec. Speed?",
        options: ["20 m/s", "30 m/s", "12 m/s", "60 m/s"],
        ans: 0,
      },
    ],
    hard: [
      {
        q: "If A can do a work in 10 days & B in 15 days, together?",
        options: ["5 days", "6 days", "4 days", "8 days"],
        ans: 1,
      },
    ],
  },
};
