// My Sheet - 420 questions, no repeats.
// First 60 extra questions (array, string, logical: 5 easy, 10 medium, 5 hard each),
// then the 360 questions of LeetCode list nbs25p6v by topic and pattern. Binary Search and Two Pointers come last.
// Inside every subtopic: Easy, then Medium, then Hard.

const customSheetData = [
  {
    "id": 1217,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Contains Duplicate",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/contains-duplicate/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3OamzN90kPg",
    "explanation": "A set remembers what you have already seen, so a repeat shows up immediately.",
    "askedAt": [
      "SAP",
      "IBM",
      "Accenture",
      "Visa",
      "Infosys"
    ]
  },
  {
    "id": 3002,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Find Pivot Index",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-pivot-index/",
    "youtubeUrl": "https://www.youtube.com/watch?v=u89i60lYx8U",
    "explanation": "Right sum = total - left sum - current; stop where both sides match.",
    "askedAt": [
      "IBM",
      "Accenture"
    ]
  },
  {
    "id": 3101,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Valid Mountain Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-mountain-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Valid+Mountain+Array",
    "explanation": "Walk up as far as you can, then walk down. You must finish at the last index.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3102,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Replace Elements with Greatest Element on Right Side",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZHjKhUjcsaU",
    "explanation": "Go from right to left and carry the largest value seen so far.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 3004,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Maximum Product of Three Numbers",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-product-of-three-numbers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Product+of+Three+Numbers",
    "explanation": "Two very negative numbers can beat two positive ones, so check both cases.",
    "askedAt": [
      "Intuit"
    ]
  },
  {
    "id": 1274,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "H-Index",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/h-index/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+H-Index",
    "explanation": "After sorting from high to low, the paper at index i has i others that are at least as good."
  },
  {
    "id": 3103,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Pairs of Songs With Total Durations Divisible by 60",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Pairs+of+Songs+With+Total+Durations+Divisible+by+60",
    "explanation": "Only the remainder by 60 matters. A song with remainder r needs one with 60 - r.",
    "askedAt": [
      "Oracle"
    ]
  },
  {
    "id": 3104,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "K-diff Pairs in an Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/k-diff-pairs-in-an-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+K-diff+Pairs+in+an+Array",
    "explanation": "Count each value. Then for each different value, look for value + k.",
    "askedAt": [
      "IBM",
      "Infosys"
    ]
  },
  {
    "id": 1334,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Increasing Triplet Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/increasing-triplet-subsequence/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Increasing+Triplet+Subsequence",
    "explanation": "Keep the smallest possible first and second numbers. Anything bigger than both completes the triple."
  },
  {
    "id": 3105,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Shortest Unsorted Continuous Subarray",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-unsorted-continuous-subarray/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Unsorted+Continuous+Subarray",
    "explanation": "A number is out of place if something larger is before it or something smaller is after it.",
    "askedAt": [
      "Deloitte"
    ]
  },
  {
    "id": 3106,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Longest Mountain in Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-mountain-in-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Longest+Mountain+in+Array",
    "explanation": "Count the steps up and the steps down. A mountain needs at least one of each.",
    "askedAt": [
      "Oracle",
      "IBM"
    ]
  },
  {
    "id": 3107,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Car Pooling",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/car-pooling/",
    "youtubeUrl": "https://www.youtube.com/watch?v=08sn_w4LWEE",
    "explanation": "Write only the changes: people get in at from and get out at to. Then add up along the road.",
    "askedAt": [
      "Infosys",
      "Paytm"
    ]
  },
  {
    "id": 3108,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Contiguous Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/contiguous-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Contiguous+Array",
    "explanation": "Count a 0 as -1 and a 1 as +1. If the same sum comes back, the part between has sum 0.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "Accenture",
      "Infosys"
    ]
  },
  {
    "id": 3109,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Maximum Sum Circular Subarray",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-sum-circular-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=fxT9KjakYPM",
    "explanation": "The best part is either a normal one, or everything except the worst middle part.",
    "askedAt": [
      "Zoho",
      "Infosys"
    ]
  },
  {
    "id": 3110,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Minimum Number of Arrows to Burst Balloons",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Number+of+Arrows+to+Burst+Balloons",
    "explanation": "Sort by end. Shoot at the first end, because that arrow bursts the most without missing this balloon.",
    "askedAt": [
      "Zoho",
      "Barclays",
      "Infosys"
    ]
  },
  {
    "id": 3111,
    "step": "Basic Array Problems",
    "subtopic": "Hard",
    "title": "Put Marbles in Bags",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/put-marbles-in-bags/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Put+Marbles+in+Bags",
    "explanation": "Each cut adds the two neighbours at that place. The first and last marble always count, so they cancel.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3112,
    "step": "Basic Array Problems",
    "subtopic": "Hard",
    "title": "Minimum Number of Increments on Subarrays to Form a Target Array",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Number+of+Increments+on+Subarrays+to+Form+a+Target+Array",
    "explanation": "Going up from the left neighbour needs new steps. Going down needs none.",
    "askedAt": [
      "Oracle",
      "IBM",
      "Infosys"
    ]
  },
  {
    "id": 3113,
    "step": "Basic Array Problems",
    "subtopic": "Hard",
    "title": "Count Subarrays With Fixed Bounds",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/count-subarrays-with-fixed-bounds/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+Subarrays+With+Fixed+Bounds",
    "explanation": "For each right end, only three positions matter: the last minK, the last maxK, and the last bad number.",
    "askedAt": [
      "Visa",
      "Meesho"
    ]
  },
  {
    "id": 3114,
    "step": "Basic Array Problems",
    "subtopic": "Hard",
    "title": "Minimum Number of Taps to Open to Water a Garden",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Number+of+Taps+to+Open+to+Water+a+Garden",
    "explanation": "It is Jump Game II. For each start point, keep how far right one tap can water.",
    "askedAt": [
      "Oracle",
      "Meesho"
    ]
  },
  {
    "id": 3115,
    "step": "Basic Array Problems",
    "subtopic": "Hard",
    "title": "Minimum Cost to Make Array Equal",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-cost-to-make-array-equal/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Cost+to+Make+Array+Equal",
    "explanation": "The best target is the weighted median: the value where half of the total cost is reached.",
    "askedAt": [
      "Oracle",
      "Cisco"
    ]
  },
  {
    "id": 1067,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Add Binary",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/add-binary/",
    "youtubeUrl": "https://www.youtube.com/watch?v=keuWJ47xG8g",
    "explanation": "Add from the right with a carry, the same as normal addition but in base 2.",
    "askedAt": [
      "Zoho",
      "Deloitte",
      "Visa",
      "Infosys"
    ]
  },
  {
    "id": 1168,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Excel Sheet Column Title",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/excel-sheet-column-title/",
    "youtubeUrl": "https://www.youtube.com/watch?v=X_vJDpCCuoA",
    "explanation": "Like converting to base 26, but there is no digit 0, so subtract 1 before each step.",
    "askedAt": [
      "Zoho",
      "Accenture"
    ]
  },
  {
    "id": 3116,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Split a String in Balanced Strings",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/split-a-string-in-balanced-strings/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Split+a+String+in+Balanced+Strings",
    "explanation": "Cut as soon as the counts are equal. Waiting never gives more parts.",
    "askedAt": [
      "Infosys"
    ]
  },
  {
    "id": 1290,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Word Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/word-pattern/",
    "youtubeUrl": "https://www.youtube.com/watch?v=W_akoecmCbM",
    "explanation": "You need a match in both directions, so keep two maps."
  },
  {
    "id": 3117,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Remove All Adjacent Duplicates In String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+All+Adjacent+Duplicates+In+String",
    "explanation": "Build the answer like a stack: a letter equal to the last one removes it.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "Deloitte",
      "Paytm"
    ]
  },
  {
    "id": 1012,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Integer to Roman",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/integer-to-roman/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ohBNdSJyLh8",
    "explanation": "Always take the biggest symbol that still fits. Treat 900, 400, 90, 40, 9 and 4 as symbols too.",
    "askedAt": [
      "Oracle",
      "IBM",
      "Zoho",
      "Infosys"
    ]
  },
  {
    "id": 1165,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Compare Version Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/compare-version-numbers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Compare+Version+Numbers",
    "explanation": "Each part between the dots is a number, so compare numbers and not text.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 3118,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Minimum Time Difference",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-time-difference/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Time+Difference",
    "explanation": "Turn the times into minutes and sort. Only neighbours matter, plus the last with the first.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 3119,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Optimal Partition of String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/optimal-partition-of-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=CKZPdiXiQf0",
    "explanation": "Make each part as long as you can. Start a new one only when a letter repeats.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3120,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Partition Labels",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/partition-labels/",
    "youtubeUrl": "https://www.youtube.com/watch?v=B7m8UmZE-vw",
    "explanation": "A part must reach the last position of every letter inside it.",
    "askedAt": [
      "Barclays",
      "Infosys"
    ]
  },
  {
    "id": 3121,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Remove All Occurrences of a Substring",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-all-occurrences-of-a-substring/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+All+Occurrences+of+a+Substring",
    "explanation": "Build the answer letter by letter. Check only whether it now ends with part.",
    "askedAt": [
      "Zoho",
      "Infosys"
    ]
  },
  {
    "id": 3122,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Validate IP Address",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/validate-ip-address/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Validate+IP+Address",
    "explanation": "Split it into pieces, then check each piece with the rules of its type.",
    "askedAt": [
      "SAP",
      "Intuit"
    ]
  },
  {
    "id": 3123,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Minimum Deletions to Make Character Frequencies Unique",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/",
    "youtubeUrl": "https://www.youtube.com/watch?v=h8AZEN49gTc",
    "explanation": "Take the counts from largest to smallest. Each must be smaller than the one before it.",
    "askedAt": [
      "American Express",
      "Intuit"
    ]
  },
  {
    "id": 3124,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Reverse Substrings Between Each Pair of Parentheses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reverse+Substrings+Between+Each+Pair+of+Parentheses",
    "explanation": "When you open a bracket, remember where it started. When you close it, reverse from there.",
    "askedAt": [
      "Oracle"
    ]
  },
  {
    "id": 1179,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Largest Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/largest-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WDx6Y4i4xJ8",
    "explanation": "Compare two numbers as text: a goes before b if a + b is larger than b + a.",
    "askedAt": [
      "Oracle",
      "ServiceNow",
      "Zoho",
      "Accenture",
      "Infosys"
    ]
  },
  {
    "id": 1065,
    "step": "Basic String Problems",
    "subtopic": "Hard",
    "title": "Valid Number",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/valid-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Valid+Number",
    "explanation": "Track what you have seen so far: a digit, a dot and an e. Check each new character against those flags."
  },
  {
    "id": 3125,
    "step": "Basic String Problems",
    "subtopic": "Hard",
    "title": "Last Substring in Lexicographical Order",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/last-substring-in-lexicographical-order/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Last+Substring+in+Lexicographical+Order",
    "explanation": "The answer always runs to the end of s. So compare two start positions and drop the worse one.",
    "askedAt": [
      "IBM",
      "Qualcomm"
    ]
  },
  {
    "id": 3126,
    "step": "Basic String Problems",
    "subtopic": "Hard",
    "title": "Minimum Number of Moves to Make Palindrome",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Number+of+Moves+to+Make+Palindrome",
    "explanation": "Fix the outer letters first. Bring the partner of the left letter to the right end.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3127,
    "step": "Basic String Problems",
    "subtopic": "Hard",
    "title": "Number of Atoms",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-atoms/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Number+of+Atoms",
    "explanation": "Read it from right to left. You then see each multiplier before the atoms it belongs to."
  },
  {
    "id": 1068,
    "step": "Basic String Problems",
    "subtopic": "Hard",
    "title": "Text Justification",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/text-justification/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TzMl4Z7pVh8",
    "explanation": "Handle one line at a time: first choose its words, then work out the spaces.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 3128,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Number of Changing Keys",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-changing-keys/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Number+of+Changing+Keys",
    "explanation": "Compare each letter with the one before it, both in lower case.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 3129,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Minimum Cost to Move Chips to The Same Position",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Cost+to+Move+Chips+to+The+Same+Position",
    "explanation": "Free moves keep a chip on odd or even places. So only odd and even matter.",
    "askedAt": [
      "Infosys"
    ]
  },
  {
    "id": 3130,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Two Furthest Houses With Different Colors",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/two-furthest-houses-with-different-colors/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Two+Furthest+Houses+With+Different+Colors",
    "explanation": "One of the two houses is always the first or the last one.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 1292,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Nim Game",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/nim-game/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Nim+Game",
    "explanation": "If you always leave a multiple of 4, the other player can never win."
  },
  {
    "id": 3025,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Day of the Week",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/day-of-the-week/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Day+of+the+Week",
    "explanation": "Count the days from a date you already know, then take % 7.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 1299,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Bulls and Cows",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/bulls-and-cows/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Bulls+and+Cows",
    "explanation": "Count the bulls first. The digits left over in both numbers give the cows."
  },
  {
    "id": 1006,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Zigzag Conversion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/zigzag-conversion/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Q2Tw6gcVEwc",
    "explanation": "You do not need a grid. Just know which row each letter falls in.",
    "askedAt": [
      "Oracle",
      "Zoho",
      "Siemens",
      "Infosys"
    ]
  },
  {
    "id": 1059,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Spiral Matrix II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/spiral-matrix-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RvLrWFBJ9fM",
    "explanation": "The same four borders as Spiral Matrix, but you write numbers instead of reading them."
  },
  {
    "id": 3131,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Sequential Digits",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sequential-digits/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sequential+Digits",
    "explanation": "Every such number is a slice of \"123456789\", so there are only a few.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 3132,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Partitioning Into Minimum Number Of Deci-Binary Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Partitioning+Into+Minimum+Number+Of+Deci-Binary+Numbers",
    "explanation": "Each number adds at most 1 to a digit. So the largest digit is the answer.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 1319,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Bulb Switcher",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/bulb-switcher/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Bulb+Switcher",
    "explanation": "Bulb k is switched once for each of its divisors. Only perfect squares have an odd number of divisors.",
    "askedAt": [
      "Infosys"
    ]
  },
  {
    "id": 1289,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Game of Life",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/game-of-life/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Game+of+Life",
    "explanation": "All cells change at the same time, so keep the old value and store the new one next to it."
  },
  {
    "id": 1223,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Rectangle Area",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rectangle-area/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Rectangle+Area",
    "explanation": "Total = area A + area B - the overlap."
  },
  {
    "id": 3133,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Rotating the Box",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotating-the-box/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Rotating+the+Box",
    "explanation": "Down after the turn is right before it. So let the stones slide right first, then turn the box.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 3134,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Reach a Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reach-a-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reach+a+Number",
    "explanation": "Go right until you reach or pass the target. An even extra can be fixed by turning one move around.",
    "askedAt": [
      "IBM",
      "Meesho"
    ]
  },
  {
    "id": 3135,
    "step": "Logical Thinking Problems",
    "subtopic": "Hard",
    "title": "Minimum Initial Energy to Finish Tasks",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Initial+Energy+to+Finish+Tasks",
    "explanation": "Do first the task that gives back the most: the one with the largest minimum - actual.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3136,
    "step": "Logical Thinking Problems",
    "subtopic": "Hard",
    "title": "Super Washing Machines",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/super-washing-machines/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Super+Washing+Machines",
    "explanation": "Look at each machine. Either many dresses must pass by it, or it must give away many itself."
  },
  {
    "id": 3137,
    "step": "Logical Thinking Problems",
    "subtopic": "Hard",
    "title": "Orderly Queue",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/orderly-queue/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Orderly+Queue",
    "explanation": "With k of 2 or more you can swap neighbours, so any order is possible. With k = 1 you can only rotate."
  },
  {
    "id": 3138,
    "step": "Logical Thinking Problems",
    "subtopic": "Hard",
    "title": "Number of Ways to Divide a Long Corridor",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Number+of+Ways+to+Divide+a+Long+Corridor",
    "explanation": "Seats must pair up in order. Between two pairs, the wall can go before or after each plant."
  },
  {
    "id": 3139,
    "step": "Logical Thinking Problems",
    "subtopic": "Hard",
    "title": "Count All Valid Pickup and Delivery Options",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OpgslsirW8s",
    "explanation": "Add the orders one at a time and count the places where the new pair can go."
  },
  {
    "id": 1066,
    "step": "Arrays & Matrix",
    "subtopic": "Plus One",
    "title": "Plus One",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/plus-one/",
    "youtubeUrl": "https://www.youtube.com/watch?v=jIaA8boiG1s",
    "explanation": "Only 9s pass the carry on, so stop at the first digit that is not 9."
  },
  {
    "id": 1088,
    "step": "Arrays & Matrix",
    "subtopic": "Merge Sorted Array",
    "title": "Merge Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/merge-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=n7uwj04E0I4",
    "explanation": "The empty space is at the end, so fill from the back with the larger of the two last elements."
  },
  {
    "id": 1048,
    "step": "Arrays & Matrix",
    "subtopic": "In-place Rotation",
    "title": "Rotate Image",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-image/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Z0R2u6gd3GU",
    "explanation": "Turning clockwise is the same as swapping rows with columns and then reversing every row."
  },
  {
    "id": 1189,
    "step": "Arrays & Matrix",
    "subtopic": "In-place Rotation",
    "title": "Rotate Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Reversing the whole array brings the last k elements to the front; reversing each part then fixes the order."
  },
  {
    "id": 1054,
    "step": "Arrays & Matrix",
    "subtopic": "Spiral Traversal",
    "title": "Spiral Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/spiral-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3Zv-s9UUrFM",
    "explanation": "Keep four borders and move each one inwards after reading that side."
  },
  {
    "id": 3140,
    "step": "Arrays & Matrix",
    "subtopic": "Spiral Traversal",
    "title": "Spiral Matrix III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/spiral-matrix-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Spiral+Matrix+III",
    "explanation": "Walk 1, 1, 2, 2, 3, 3 steps, turning each time, and keep only the cells inside the grid."
  },
  {
    "id": 3141,
    "step": "Arrays & Matrix",
    "subtopic": "Spiral Traversal",
    "title": "Spiral Matrix IV",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/spiral-matrix-iv/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Spiral+Matrix+IV",
    "explanation": "Walk the spiral with four borders and fill -1 when the list ends."
  },
  {
    "id": 1073,
    "step": "Arrays & Matrix",
    "subtopic": "Set Matrix Zeroes",
    "title": "Set Matrix Zeroes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/set-matrix-zeroes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=N0MgLvceX7M",
    "explanation": "First only mark which rows and columns contain a 0. Change the matrix in a second pass."
  },
  {
    "id": 1238,
    "step": "Arrays & Matrix",
    "subtopic": "Prefix & Suffix Products",
    "title": "Product of Array Except Self",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/product-of-array-except-self/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bNvIQI2wAjk",
    "explanation": "The answer at i is (product of everything on the left) * (product of everything on the right)."
  },
  {
    "id": 1152,
    "step": "Arrays & Matrix",
    "subtopic": "Maximum Product",
    "title": "Maximum Product Subarray",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-product-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lXVy6YWFcRM",
    "explanation": "Track max_prod and min_prod at each index due to negative numbers."
  },
  {
    "id": 3142,
    "step": "Arrays & Matrix",
    "subtopic": "Cyclic Sort",
    "title": "Find All Numbers Disappeared in an Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8i-f24YFWC4",
    "explanation": "Mark index value - 1 as negative. The indexes that stay positive are missing."
  },
  {
    "id": 3143,
    "step": "Arrays & Matrix",
    "subtopic": "Cyclic Sort",
    "title": "Find All Duplicates in an Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-all-duplicates-in-an-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+All+Duplicates+in+an+Array",
    "explanation": "Use the value as an index and flip the sign there. If it is already negative, it is a repeat."
  },
  {
    "id": 1041,
    "step": "Arrays & Matrix",
    "subtopic": "Cyclic Sort",
    "title": "First Missing Positive",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/first-missing-positive/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8g78yfzMlao",
    "explanation": "Place each value v at index v - 1 by swapping; the first index that does not match gives the answer."
  },
  {
    "id": 1009,
    "step": "Strings",
    "subtopic": "Palindrome Check",
    "title": "Palindrome Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Reverse only half of the digits, so nothing can overflow."
  },
  {
    "id": 1125,
    "step": "Strings",
    "subtopic": "Palindrome Check",
    "title": "Valid Palindrome",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-palindrome/",
    "youtubeUrl": "https://www.youtube.com/watch?v=twuC1F6gLI8",
    "explanation": "Skip anything that is not a letter or digit, lowercase the rest, compare both ends."
  },
  {
    "id": 3144,
    "step": "Strings",
    "subtopic": "Palindrome Check",
    "title": "Valid Palindrome II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-palindrome-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JrxRYBwG6EI",
    "explanation": "At the first mismatch, skip either the left or the right letter and check the rest."
  },
  {
    "id": 1013,
    "step": "Strings",
    "subtopic": "Roman to Integer",
    "title": "Roman to Integer",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/roman-to-integer/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3jdxYj3DD98",
    "explanation": "Add each symbol, but subtract it when a bigger symbol comes right after it."
  },
  {
    "id": 1242,
    "step": "Strings",
    "subtopic": "Anagram Check",
    "title": "Valid Anagram",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-anagram/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9UtInBqnCgA",
    "explanation": "Anagrams have equal letter counts, so count up with one word and down with the other."
  },
  {
    "id": 1049,
    "step": "Strings",
    "subtopic": "Anagram Check",
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/group-anagrams/",
    "youtubeUrl": "https://www.youtube.com/watch?v=vzdNOK2oB2E",
    "explanation": "Sorting the letters gives the same key for every anagram, so use it as the map key."
  },
  {
    "id": 3145,
    "step": "Strings",
    "subtopic": "Repeated Pattern",
    "title": "Repeated Substring Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/repeated-substring-pattern/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Repeated+Substring+Pattern",
    "explanation": "If s appears inside (s + s) without the first and last letters, it repeats."
  },
  {
    "id": 1008,
    "step": "Strings",
    "subtopic": "String to Integer",
    "title": "String to Integer (atoi)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/string-to-integer-atoi/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+String+to+Integer+%28atoi%29",
    "explanation": "Do the steps strictly in order: spaces, sign, digits, and stop at the first other character."
  },
  {
    "id": 1043,
    "step": "Strings",
    "subtopic": "Multiply Strings",
    "title": "Multiply Strings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/multiply-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1vZswirL8Y8",
    "explanation": "Do it as on paper: digit i times digit j lands in places i + j and i + j + 1."
  },
  {
    "id": 1028,
    "step": "Strings",
    "subtopic": "String Matching",
    "title": "Find the Index of the First Occurrence in a String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JoF0Z7nVSrA",
    "explanation": "Try every starting place and compare letter by letter. KMP makes this faster, but learn this version first."
  },
  {
    "id": 3146,
    "step": "Strings",
    "subtopic": "String Matching",
    "title": "Rotate String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Rotate+String",
    "explanation": "It is a rotation if the lengths match and goal is inside s + s."
  },
  {
    "id": 3147,
    "step": "Strings",
    "subtopic": "String Matching",
    "title": "Repeated String Match",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/repeated-string-match/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Repeated+String+Match",
    "explanation": "Repeat a until it is at least as long as b, then try once more."
  },
  {
    "id": 1214,
    "step": "Strings",
    "subtopic": "String Matching",
    "title": "Shortest Palindrome",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-palindrome/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Palindrome",
    "explanation": "Find the longest palindromic prefix with an LPS array."
  },
  {
    "id": 3148,
    "step": "Strings",
    "subtopic": "String Matching",
    "title": "Find Beautiful Indices in the Given Array II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+Beautiful+Indices+in+the+Given+Array+II",
    "explanation": "Find all matches of a and b with KMP, then check nearby ones with two pointers."
  },
  {
    "id": 1231,
    "step": "Bit Manipulation",
    "subtopic": "Power of Two / Four",
    "title": "Power of Two",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-two/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Power+of+Two",
    "explanation": "N > 0 and (N & (N - 1)) == 0."
  },
  {
    "id": 1342,
    "step": "Bit Manipulation",
    "subtopic": "Power of Two / Four",
    "title": "Power of Four",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-four/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Power+of+Four",
    "explanation": "It must be a power of 2, and its single 1 bit must be in an even position (counting from 0)."
  },
  {
    "id": 1191,
    "step": "Bit Manipulation",
    "subtopic": "Counting Set Bits",
    "title": "Number of 1 Bits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-1-bits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=5Km3utixwZs",
    "explanation": "n = n & (n-1) loop count."
  },
  {
    "id": 1338,
    "step": "Bit Manipulation",
    "subtopic": "Counting Bits",
    "title": "Counting Bits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/counting-bits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RyBM56RIWrM",
    "explanation": "bits[i] = bits[i / 2] + (i % 2)."
  },
  {
    "id": 1136,
    "step": "Bit Manipulation",
    "subtopic": "XOR",
    "title": "Single Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/single-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bYWLJb3vCWY",
    "explanation": "XOR all elements. Duplicates cancel out."
  },
  {
    "id": 1268,
    "step": "Bit Manipulation",
    "subtopic": "XOR",
    "title": "Missing Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/missing-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WnPLSRLSANE",
    "explanation": "XOR sum 0..N with XOR sum of array elements."
  },
  {
    "id": 3149,
    "step": "Bit Manipulation",
    "subtopic": "XOR",
    "title": "Find the Difference",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-difference/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+the+Difference",
    "explanation": "XOR all the letters of both strings. Only the added one is left."
  },
  {
    "id": 1137,
    "step": "Bit Manipulation",
    "subtopic": "XOR",
    "title": "Single Number II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-number-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Single+Number+II",
    "explanation": "Count each bit across all numbers; what is left after % 3 belongs to the answer."
  },
  {
    "id": 1021,
    "step": "Linked List",
    "subtopic": "Merge Two Lists",
    "title": "Merge Two Sorted Lists",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Xb4slcp1U38",
    "explanation": "Use a dummy node and always attach the smaller of the two heads."
  },
  {
    "id": 1160,
    "step": "Linked List",
    "subtopic": "Intersection",
    "title": "Intersection of Two Linked Lists",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0DYoPz2Tpt4",
    "explanation": "Two pointers switching heads upon null."
  },
  {
    "id": 1206,
    "step": "Linked List",
    "subtopic": "In-place Reversal",
    "title": "Reverse Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=D2vI2DNJGd8",
    "explanation": "Pointers prev = null, curr = head. Reverse pointers."
  },
  {
    "id": 1083,
    "step": "Linked List",
    "subtopic": "In-place Reversal",
    "title": "Remove Duplicates from Sorted List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=p10f-VpO4nE",
    "explanation": "The list is sorted, so while the next node has the same value, skip it."
  },
  {
    "id": 1234,
    "step": "Linked List",
    "subtopic": "In-place Reversal",
    "title": "Palindrome Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lRY_G-u_8jk",
    "explanation": "Find the middle, reverse the second half, then compare both halves."
  },
  {
    "id": 1092,
    "step": "Linked List",
    "subtopic": "In-place Reversal",
    "title": "Reverse Linked List II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RF_M9tX4Eag",
    "explanation": "Walk to the node before the part, then move each next node to the front of that part."
  },
  {
    "id": 1082,
    "step": "Linked List",
    "subtopic": "In-place Reversal",
    "title": "Remove Duplicates from Sorted List II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+Duplicates+from+Sorted+List+II",
    "explanation": "With a dummy node, remember the last node that is surely unique and skip each whole group of repeats."
  },
  {
    "id": 1025,
    "step": "Linked List",
    "subtopic": "In-place Reversal",
    "title": "Reverse Nodes in k-Group",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lIar1skcQYI",
    "explanation": "Reverse k nodes recursively if available."
  },
  {
    "id": 1002,
    "step": "Linked List",
    "subtopic": "Adding Numbers",
    "title": "Add Two Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/add-two-numbers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LBVsXSMOIk4",
    "explanation": "Add node by node with a carry; do not forget the final carry."
  },
  {
    "id": 3150,
    "step": "Linked List",
    "subtopic": "Adding Numbers",
    "title": "Plus One Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/plus-one-linked-list/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Plus+One+Linked+List",
    "explanation": "Find the last digit that is not 9, add 1 to it, and set everything after it to 0."
  },
  {
    "id": 1024,
    "step": "Linked List",
    "subtopic": "Reordering",
    "title": "Swap Nodes in Pairs",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/swap-nodes-in-pairs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=o811TZLAWOo",
    "explanation": "For every pair, relink the previous node to the second one, and the first one to the rest."
  },
  {
    "id": 1061,
    "step": "Linked List",
    "subtopic": "Reordering",
    "title": "Rotate List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=uT7YI7XbTY8",
    "explanation": "Make ring, cut at len - k % len."
  },
  {
    "id": 1086,
    "step": "Linked List",
    "subtopic": "Reordering",
    "title": "Partition List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/partition-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KT1iUciJr4g",
    "explanation": "Build two lists, one for smaller nodes and one for the rest, then join them."
  },
  {
    "id": 1143,
    "step": "Linked List",
    "subtopic": "Reordering",
    "title": "Reorder List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reorder-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=S5bfdUTrKLM",
    "explanation": "Find the middle, reverse the second half, then join the two halves one node at a time."
  },
  {
    "id": 1328,
    "step": "Linked List",
    "subtopic": "Reordering",
    "title": "Odd Even Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/odd-even-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qf6qp7GzD5Q",
    "explanation": "Separate odd and even pointer chains."
  },
  {
    "id": 1020,
    "step": "Stack",
    "subtopic": "Valid Parentheses",
    "title": "Valid Parentheses",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xwjS0iZhw4I",
    "explanation": "Stack pop and match brackets."
  },
  {
    "id": 3151,
    "step": "Stack",
    "subtopic": "Valid Parentheses",
    "title": "Minimum Add to Make Parentheses Valid",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Add+to+Make+Parentheses+Valid",
    "explanation": "Count open brackets. Each ) with nothing to match needs one more (."
  },
  {
    "id": 3152,
    "step": "Stack",
    "subtopic": "Valid Parentheses",
    "title": "Minimum Remove to Make Valid Parentheses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Remove+to+Make+Valid+Parentheses",
    "explanation": "Mark the brackets without a partner using a stack of indexes, then skip them."
  },
  {
    "id": 3153,
    "step": "Stack",
    "subtopic": "Valid Parentheses",
    "title": "Minimum Number of Swaps to Make the String Balanced",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3YDBT9ZrfaU",
    "explanation": "Count the unmatched ]. One swap fixes two of them, so the answer is (count + 1) / 2."
  },
  {
    "id": 1032,
    "step": "Stack",
    "subtopic": "Valid Parentheses",
    "title": "Longest Valid Parentheses",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/longest-valid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Longest+Valid+Parentheses",
    "explanation": "Push indices on a stack; after each match, the length is the current index minus the index on top."
  },
  {
    "id": 1155,
    "step": "Stack",
    "subtopic": "Min Stack",
    "title": "Min Stack",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/min-stack/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NdDIaH91P0g",
    "explanation": "Store the minimum so far together with every element."
  },
  {
    "id": 1071,
    "step": "Stack",
    "subtopic": "Simulation",
    "title": "Simplify Path",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/simplify-path/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qYlHrAKJfyA",
    "explanation": "Split on \"/\", push folder names on a stack, and pop when you see \"..\"."
  },
  {
    "id": 3154,
    "step": "Stack",
    "subtopic": "Simulation",
    "title": "Decode String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/decode-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qB0zZpBJlh8",
    "explanation": "Push the text so far and the number at [, and combine them at ]."
  },
  {
    "id": 3155,
    "step": "Stack",
    "subtopic": "Simulation",
    "title": "Asteroid Collision",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/asteroid-collision/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_eYGqw_VDR4",
    "explanation": "Only a right-moving one followed by a left-moving one can crash. The smaller explodes."
  },
  {
    "id": 3156,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Next Greater Element I",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/next-greater-element-i/",
    "youtubeUrl": "https://www.youtube.com/watch?v=e7XQLtOQM3I",
    "explanation": "Find the next greater for every number in nums2 with a stack, and store it in a map."
  },
  {
    "id": 3157,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Final Prices With a Special Discount in a Shop",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Final+Prices+With+a+Special+Discount+in+a+Shop",
    "explanation": "The discount is the next smaller or equal price, so use an increasing stack."
  },
  {
    "id": 3158,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Daily Temperatures",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/daily-temperatures/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cTBiBSnjO3c",
    "explanation": "Keep the days still waiting on a decreasing stack. A warmer day answers them."
  },
  {
    "id": 3159,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Next Greater Element II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/next-greater-element-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7PrncD7v9YQ",
    "explanation": "Go around twice using index % n with a decreasing stack."
  },
  {
    "id": 3160,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Online Stock Span",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/online-stock-span/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eay-zoSRkVc",
    "explanation": "Pop smaller prices and add their spans to today's span."
  },
  {
    "id": 3161,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Remove K Digits",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-k-digits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=jmbuRzYPGrg",
    "explanation": "Remove a digit when a smaller one comes after it. Keep the stack increasing."
  },
  {
    "id": 3162,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Find the Most Competitive Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-most-competitive-subsequence/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+the+Most+Competitive+Subsequence",
    "explanation": "Keep an increasing stack, but pop only if enough numbers are left to reach k."
  },
  {
    "id": 3163,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Sum of Subarray Minimums",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sum-of-subarray-minimums/",
    "youtubeUrl": "https://www.youtube.com/watch?v=v0e8p9JCgRc",
    "explanation": "For each number, count the subarrays where it is the minimum using the smaller one on each side."
  },
  {
    "id": 3164,
    "step": "Stack",
    "subtopic": "Monotonic Stack",
    "title": "Maximum Width Ramp",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-width-ramp/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Width+Ramp",
    "explanation": "Keep a decreasing stack of start indexes, then match them from the right end."
  },
  {
    "id": 1150,
    "step": "Stack",
    "subtopic": "Expression Evaluation",
    "title": "Evaluate Reverse Polish Notation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    "youtubeUrl": "https://www.youtube.com/watch?v=iu0082c4HDE",
    "explanation": "Push numbers; at an operator pop two, calculate in the right order, and push the result."
  },
  {
    "id": 1227,
    "step": "Stack",
    "subtopic": "Expression Evaluation",
    "title": "Basic Calculator II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/basic-calculator-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Basic+Calculator+II",
    "explanation": "Push each signed number; do * and / at once with the top of the stack, then add everything up."
  },
  {
    "id": 1224,
    "step": "Stack",
    "subtopic": "Expression Evaluation",
    "title": "Basic Calculator",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/basic-calculator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Basic+Calculator",
    "explanation": "At \"(\" push the result so far and the sign; at \")\" combine the inner result with them."
  },
  {
    "id": 3165,
    "step": "Stack",
    "subtopic": "Expression Evaluation",
    "title": "Basic Calculator III",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/basic-calculator-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Basic+Calculator+III",
    "explanation": "Combine Basic Calculator I and II: use recursion or a stack for brackets, and do * and / first."
  },
  {
    "id": 1084,
    "step": "Stack",
    "subtopic": "Largest Rectangle",
    "title": "Largest Rectangle in Histogram",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Bzat9vgD0fs",
    "explanation": "Monotonic stack for NSE and PSE."
  },
  {
    "id": 1085,
    "step": "Stack",
    "subtopic": "Largest Rectangle",
    "title": "Maximal Rectangle",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/maximal-rectangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tOylVCugy9k",
    "explanation": "Turn every row into a histogram and solve the largest rectangle in it."
  },
  {
    "id": 1346,
    "step": "Sliding Window",
    "subtopic": "Fixed Size",
    "title": "Moving Average from Data Stream",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/moving-average-from-data-stream/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Moving+Average+from+Data+Stream",
    "explanation": "Keep the last few numbers in a queue with their running sum; drop the oldest when the window is full."
  },
  {
    "id": 3166,
    "step": "Sliding Window",
    "subtopic": "Fixed Size",
    "title": "Maximum Average Subarray I",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-average-subarray-i/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Average+Subarray+I",
    "explanation": "Keep the sum of k numbers: add the new one, remove the old one."
  },
  {
    "id": 3167,
    "step": "Sliding Window",
    "subtopic": "Fixed Size",
    "title": "Calculate Compressed Mean",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/calculate-compressed-mean/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Calculate+Compressed+Mean",
    "explanation": "Add value times count for the sum, add the counts, then divide."
  },
  {
    "id": 3168,
    "step": "Sliding Window",
    "subtopic": "Fixed Size",
    "title": "Find X-Sum of All K-Long Subarrays I",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+X-Sum+of+All+K-Long+Subarrays+I",
    "explanation": "The limits are small, so count each window and sort by frequency, then by value."
  },
  {
    "id": 3169,
    "step": "Sliding Window",
    "subtopic": "Fixed Size",
    "title": "Find the Power of K-Size Subarrays I",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-power-of-k-size-subarrays-i/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+the+Power+of+K-Size+Subarrays+I",
    "explanation": "Count how many numbers in a row go up by exactly 1. The window is good when the count reaches k."
  },
  {
    "id": 3170,
    "step": "Sliding Window",
    "subtopic": "Character Frequency",
    "title": "Find All Anagrams in a String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=G8xtZy0fDKg",
    "explanation": "Slide a window of p's length and compare letter counts."
  },
  {
    "id": 3171,
    "step": "Sliding Window",
    "subtopic": "Character Frequency",
    "title": "Permutation in String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/permutation-in-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UbyhOgBN834",
    "explanation": "A permutation has the same letter counts, so slide a window of s1's length over s2."
  },
  {
    "id": 1219,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Contains Duplicate II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/contains-duplicate-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ypn0aZ0nrL4",
    "explanation": "Keep a set of the last k numbers only; a repeat inside that window is the answer."
  },
  {
    "id": 1003,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Longest Substring Without Repeating Characters",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-zSxTJkcdAo",
    "explanation": "Sliding window with map last_seen_index."
  },
  {
    "id": 1209,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Minimum Size Subarray Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-size-subarray-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=aYqYMIqZx5s",
    "explanation": "Grow the window until the sum reaches the target, then shrink from the left while it still does."
  },
  {
    "id": 3172,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Longest Repeating Character Replacement",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-repeating-character-replacement/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_eNhaDCr6P0",
    "explanation": "Window size minus the most frequent letter is the number of changes. Keep it at most k."
  },
  {
    "id": 3173,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Subarray Product Less Than K",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subarray-product-less-than-k/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Subarray+Product+Less+Than+K",
    "explanation": "Shrink the window while the product is k or more. Each right end adds window-size subarrays."
  },
  {
    "id": 3174,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Fruit Into Baskets",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/fruit-into-baskets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=e3bs0uA1NhQ",
    "explanation": "Find the longest window that has at most two different values."
  },
  {
    "id": 3175,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Max Consecutive Ones III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/max-consecutive-ones-iii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3E4JBHSLpYk",
    "explanation": "Find the longest window that has at most k zeros."
  },
  {
    "id": 3176,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Longest+Continuous+Subarray+With+Absolute+Diff+Less+Than+or+Equal+to+Limit",
    "explanation": "Keep the window's maximum and minimum in two monotonic deques."
  },
  {
    "id": 3177,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Longest Subarray of 1's After Deleting One Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Longest+Subarray+of+1%27s+After+Deleting+One+Element",
    "explanation": "Find the longest window with at most one zero, then subtract one for the deleted element."
  },
  {
    "id": 3178,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Minimum Operations to Reduce X to Zero",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xumn16n7njs",
    "explanation": "Turn it around: find the longest middle subarray with sum total minus x."
  },
  {
    "id": 3179,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Frequency of the Most Frequent Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/frequency-of-the-most-frequent-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=vgBrQ0NM5vE",
    "explanation": "Sort. A window works if raising everything to its largest value costs at most k."
  },
  {
    "id": 3180,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Maximum Sum of Distinct Subarrays With Length K",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Sum+of+Distinct+Subarrays+With+Length+K",
    "explanation": "Use a fixed window of k with a count map. The sum counts only when all k values differ."
  },
  {
    "id": 3181,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Take K of Each Character From Left and Right",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Take+K+of+Each+Character+From+Left+and+Right",
    "explanation": "Find the longest middle part you can leave while k of each letter stay outside."
  },
  {
    "id": 3182,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Continuous Subarrays",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/continuous-subarrays/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Continuous+Subarrays",
    "explanation": "Keep the window's max and min at most 2 apart. Each right end adds window-size subarrays."
  },
  {
    "id": 3183,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Maximum Beauty of an Array After Applying Operation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Beauty+of+an+Array+After+Applying+Operation",
    "explanation": "Sort, then find the longest window where the largest minus the smallest is at most 2k."
  },
  {
    "id": 3184,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Find Longest Special Substring That Occurs Thrice I",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+Longest+Special+Substring+That+Occurs+Thrice+I",
    "explanation": "For each letter keep the lengths of its runs. The three longest runs decide the answer."
  },
  {
    "id": 3185,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Maximum Good Subarray Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-good-subarray-sum/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Good+Subarray+Sum",
    "explanation": "For each value keep the smallest prefix sum before it, then look up value minus k and plus k."
  },
  {
    "id": 3186,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Maximum Frequency of an Element After Performing Operations I",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Frequency+of+an+Element+After+Performing+Operations+I",
    "explanation": "Sort. For each target, count numbers within k of it, limited by the operations allowed."
  },
  {
    "id": 1076,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Minimum Window Substring",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-window-substring/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WJaij9ffOIY",
    "explanation": "Expand right, shrink left."
  },
  {
    "id": 3187,
    "step": "Sliding Window",
    "subtopic": "Variable Size",
    "title": "Maximum Frequency of an Element After Performing Operations II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Frequency+of+an+Element+After+Performing+Operations+II",
    "explanation": "Same idea as version I, but use a sliding window or difference map because values are large."
  },
  {
    "id": 3188,
    "step": "Sliding Window",
    "subtopic": "Monotonic Queue",
    "title": "Jump Game VI",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game-vi/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Jump+Game+VI",
    "explanation": "Best score at i is nums[i] plus the maximum of the last k scores. A deque gives that maximum."
  },
  {
    "id": 1239,
    "step": "Sliding Window",
    "subtopic": "Monotonic Queue",
    "title": "Sliding Window Maximum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/sliding-window-maximum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NwBvene4Imo",
    "explanation": "A deque of indices with decreasing values; the front is the maximum."
  },
  {
    "id": 3189,
    "step": "Sliding Window",
    "subtopic": "Monotonic Queue",
    "title": "Shortest Subarray with Sum at Least K",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Subarray+with+Sum+at+Least+K",
    "explanation": "Use prefix sums with an increasing deque, because negative numbers break the normal window."
  },
  {
    "id": 1078,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsets & Combinations",
    "title": "Subsets",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subsets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LqKaUv1G3_I",
    "explanation": "Pick/Not Pick recursive pattern."
  },
  {
    "id": 1090,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsets & Combinations",
    "title": "Subsets II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subsets-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RIn3gOkbhQE",
    "explanation": "Skip duplicates at same depth."
  },
  {
    "id": 1077,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsets & Combinations",
    "title": "Combinations",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combinations/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q0s6m7AiM7o",
    "explanation": "Choose numbers in increasing order and stop at k; stop early when too few numbers are left."
  },
  {
    "id": 1017,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsets & Combinations",
    "title": "Letter Combinations of a Phone Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0snEunUacZY",
    "explanation": "One recursion level per digit, one branch per letter on that key."
  },
  {
    "id": 1039,
    "step": "Recursion & Backtracking",
    "subtopic": "Combination Sum",
    "title": "Combination Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OyZFFqQtu98",
    "explanation": "Include/Exclude pattern."
  },
  {
    "id": 1040,
    "step": "Recursion & Backtracking",
    "subtopic": "Combination Sum",
    "title": "Combination Sum II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=G1fRTGRxXU8",
    "explanation": "Sort and skip duplicates."
  },
  {
    "id": 1046,
    "step": "Recursion & Backtracking",
    "subtopic": "Permutations",
    "title": "Permutations",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/permutations/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s7AvT7cGdSo",
    "explanation": "Fill one position at a time with any unused number, then undo the choice."
  },
  {
    "id": 1031,
    "step": "Recursion & Backtracking",
    "subtopic": "Permutations",
    "title": "Next Permutation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/next-permutation/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JDOXKqF60RQ",
    "explanation": "Find breakpoint arr[i] < arr[i+1], swap with next larger from right, reverse suffix."
  },
  {
    "id": 1060,
    "step": "Recursion & Backtracking",
    "subtopic": "Permutations",
    "title": "Permutation Sequence",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/permutation-sequence/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Permutation+Sequence",
    "explanation": "Each first digit covers (n - 1)! permutations, so divide k by that to pick the digits directly."
  },
  {
    "id": 1131,
    "step": "Recursion & Backtracking",
    "subtopic": "Palindrome Partitioning",
    "title": "Palindrome Partitioning",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-partitioning/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_H8V5hJUGd0",
    "explanation": "Partition string if prefix is palindrome."
  },
  {
    "id": 1022,
    "step": "Recursion & Backtracking",
    "subtopic": "Parentheses Generation",
    "title": "Generate Parentheses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/generate-parentheses/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s9fokUqJ76A",
    "explanation": "Track open and close counts."
  },
  {
    "id": 1301,
    "step": "Recursion & Backtracking",
    "subtopic": "Parentheses Generation",
    "title": "Remove Invalid Parentheses",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/remove-invalid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+Invalid+Parentheses",
    "explanation": "BFS by removing one bracket at a time; the first level with valid strings is the answer."
  },
  {
    "id": 1079,
    "step": "Recursion & Backtracking",
    "subtopic": "Word Search",
    "title": "Word Search",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-search/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pfiQ_PS1g8E",
    "explanation": "DFS grid search with visited markers."
  },
  {
    "id": 3190,
    "step": "Recursion & Backtracking",
    "subtopic": "Word Search",
    "title": "Check if Word Can Be Placed In Crossword",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Check+if+Word+Can+Be+Placed+In+Crossword",
    "explanation": "Check each slot between # cells, both across and down, forwards and backwards."
  },
  {
    "id": 1212,
    "step": "Recursion & Backtracking",
    "subtopic": "Word Search",
    "title": "Word Search II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-search-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=asbcE9mZz_U",
    "explanation": "Put the words in a trie and walk the grid and the trie together; remove words once they are found."
  },
  {
    "id": 1051,
    "step": "Recursion & Backtracking",
    "subtopic": "N-Queens & Sudoku",
    "title": "N-Queens",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/n-queens/",
    "youtubeUrl": "https://www.youtube.com/watch?v=i05Ju7AftcM",
    "explanation": "Place row by row with O(1) hash checks."
  },
  {
    "id": 1037,
    "step": "Recursion & Backtracking",
    "subtopic": "N-Queens & Sudoku",
    "title": "Sudoku Solver",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/sudoku-solver/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FWAIf_EVUKE",
    "explanation": "Backtrack 1-9 digits in empty cells."
  },
  {
    "id": 1100,
    "step": "Trees",
    "subtopic": "Preorder DFS",
    "title": "Same Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/same-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BhuvF_-PWS0",
    "explanation": "Compare both roots, then both left sides, then both right sides."
  },
  {
    "id": 1101,
    "step": "Trees",
    "subtopic": "Preorder DFS",
    "title": "Symmetric Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/symmetric-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nKggNAiEpBE",
    "explanation": "Compare left's left with right's right, and left's right with right's left."
  },
  {
    "id": 1226,
    "step": "Trees",
    "subtopic": "Preorder DFS",
    "title": "Invert Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/invert-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OnSn2XEQ4MY",
    "explanation": "Swap the left and right child of every node."
  },
  {
    "id": 1257,
    "step": "Trees",
    "subtopic": "Preorder DFS",
    "title": "Binary Tree Paths",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-paths/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Binary+Tree+Paths",
    "explanation": "DFS with the path so far; save it when you reach a leaf."
  },
  {
    "id": 1105,
    "step": "Trees",
    "subtopic": "Preorder DFS",
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=aZNaLrVebKQ",
    "explanation": "The first preorder value is the root; its inorder position splits the tree."
  },
  {
    "id": 1114,
    "step": "Trees",
    "subtopic": "Preorder DFS",
    "title": "Flatten Binary Tree to Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=sWf7k1x9XR4",
    "explanation": "Process right, left, root, and always point right to the previous node."
  },
  {
    "id": 3191,
    "step": "Trees",
    "subtopic": "Preorder DFS",
    "title": "Smallest String Starting From Leaf",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/smallest-string-starting-from-leaf/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Smallest+String+Starting+From+Leaf",
    "explanation": "Build the string from the leaf up to the root and compare only at leaves."
  },
  {
    "id": 1094,
    "step": "Trees",
    "subtopic": "Inorder DFS & BST",
    "title": "Binary Tree Inorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lxTGsVXjwvM",
    "explanation": "Left -> Root -> Right."
  },
  {
    "id": 3192,
    "step": "Trees",
    "subtopic": "Inorder DFS & BST",
    "title": "Find Mode in Binary Search Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-mode-in-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+Mode+in+Binary+Search+Tree",
    "explanation": "Inorder gives sorted values, so equal values come together. Count the runs."
  },
  {
    "id": 3193,
    "step": "Trees",
    "subtopic": "Inorder DFS & BST",
    "title": "Minimum Absolute Difference in BST",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-absolute-difference-in-bst/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Absolute+Difference+in+BST",
    "explanation": "Inorder gives sorted values, so only neighbours can have the smallest difference."
  },
  {
    "id": 1098,
    "step": "Trees",
    "subtopic": "Inorder DFS & BST",
    "title": "Validate Binary Search Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/validate-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=f-sj7I5oXEI",
    "explanation": "Validate range [minVal, maxVal]."
  },
  {
    "id": 1173,
    "step": "Trees",
    "subtopic": "Inorder DFS & BST",
    "title": "Binary Search Tree Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "youtubeUrl": "https://www.youtube.com/watch?v=D2jMcmxU4bs",
    "explanation": "A stack that always holds the path to the next smallest node."
  },
  {
    "id": 1230,
    "step": "Trees",
    "subtopic": "Inorder DFS & BST",
    "title": "Kth Smallest Element in a BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9TJYWh0adfk",
    "explanation": "Inorder traversal is sorted; stop at the kth node."
  },
  {
    "id": 1104,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Maximum Depth of Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eD3tmO66aBA",
    "explanation": "1 + max(leftDepth, rightDepth)."
  },
  {
    "id": 1110,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Balanced Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/balanced-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Yt50Jfbd8Po",
    "explanation": "Return the height, or -1 as soon as a subtree is unbalanced."
  },
  {
    "id": 1145,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Binary Tree Postorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2YBhNLodD8Q",
    "explanation": "Left -> Right -> Root."
  },
  {
    "id": 3194,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Diameter of Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Rezetez59Nk",
    "explanation": "At each node the path is left height plus right height. Keep the best."
  },
  {
    "id": 1337,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "House Robber III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber-iii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nHR8ytpzz7c",
    "explanation": "Return two values for each node: the best with it robbed and the best without it."
  },
  {
    "id": 3195,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Find Leaves of Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-leaves-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+Leaves+of+Binary+Tree",
    "explanation": "The height of a node from its deepest leaf is the round in which it is removed."
  },
  {
    "id": 3196,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "All Nodes Distance K in Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=i9ORlEy6EsI",
    "explanation": "Store parents, then run BFS from the target for k steps."
  },
  {
    "id": 3197,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Delete Nodes And Return Forest",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-nodes-and-return-forest/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Delete+Nodes+And+Return+Forest",
    "explanation": "Work bottom up: if a node is deleted, its remaining children become new roots."
  },
  {
    "id": 1124,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Binary Tree Maximum Path Sum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WszrfSwMz58",
    "explanation": "Ignore negative branches; the best path bends at some node."
  },
  {
    "id": 3198,
    "step": "Trees",
    "subtopic": "Postorder DFS",
    "title": "Height of Binary Tree After Subtree Removal Queries",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Height+of+Binary+Tree+After+Subtree+Removal+Queries",
    "explanation": "Compute the height for each node beforehand: the best depth outside its subtree."
  },
  {
    "id": 1102,
    "step": "Trees",
    "subtopic": "Level Order BFS",
    "title": "Binary Tree Level Order Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=EoAsWbO7sqg",
    "explanation": "BFS using Queue."
  },
  {
    "id": 1199,
    "step": "Trees",
    "subtopic": "Level Order BFS",
    "title": "Binary Tree Right Side View",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KV4mRzTjlAk",
    "explanation": "Visit the right child first and take the first node at each new depth."
  },
  {
    "id": 1103,
    "step": "Trees",
    "subtopic": "Level Order BFS",
    "title": "Binary Tree Zigzag Level Order Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3OXWEdlIGl4",
    "explanation": "Normal level order, but fill every other level from the opposite side."
  },
  {
    "id": 3199,
    "step": "Trees",
    "subtopic": "Level Order BFS",
    "title": "Find Largest Value in Each Tree Row",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-largest-value-in-each-tree-row/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+Largest+Value+in+Each+Tree+Row",
    "explanation": "Go level by level and keep the maximum of each level."
  },
  {
    "id": 3200,
    "step": "Trees",
    "subtopic": "Level Order BFS",
    "title": "Maximum Level Sum of a Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Level+Sum+of+a+Binary+Tree",
    "explanation": "Go level by level, add up each level, and keep the first level with the largest sum."
  },
  {
    "id": 1235,
    "step": "Trees",
    "subtopic": "Lowest Common Ancestor",
    "title": "Lowest Common Ancestor of a Binary Search Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cX_kPV_foZc",
    "explanation": "The first node whose value lies between p and q."
  },
  {
    "id": 1236,
    "step": "Trees",
    "subtopic": "Lowest Common Ancestor",
    "title": "Lowest Common Ancestor of a Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_-QHfMDde90",
    "explanation": "Recursive left and right search."
  },
  {
    "id": 3201,
    "step": "Trees",
    "subtopic": "Serialization & Subtrees",
    "title": "Subtree of Another Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/subtree-of-another-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=E36O5SWp-LE",
    "explanation": "At every node of the big tree, check whether the two trees are the same."
  },
  {
    "id": 3202,
    "step": "Trees",
    "subtopic": "Serialization & Subtrees",
    "title": "Find Duplicate Subtrees",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-duplicate-subtrees/",
    "youtubeUrl": "https://www.youtube.com/watch?v=kn0Z5_qPPzY",
    "explanation": "Turn each subtree into a string or id and count repeats."
  },
  {
    "id": 1297,
    "step": "Trees",
    "subtopic": "Serialization & Subtrees",
    "title": "Serialize and Deserialize Binary Tree",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-YbXySKJsX8",
    "explanation": "Write level order with a marker for null and read it back with a queue."
  },
  {
    "id": 3203,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "Relative Ranks",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/relative-ranks/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Relative+Ranks",
    "explanation": "Sort the players by score but remember their original index."
  },
  {
    "id": 3204,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "Kth Largest Element in a Stream",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    "youtubeUrl": "https://www.youtube.com/watch?v=hOjcdrqMoQ8",
    "explanation": "Keep a min heap of size k. Its top is the kth largest."
  },
  {
    "id": 3205,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "Last Stone Weight",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/last-stone-weight/",
    "youtubeUrl": "https://www.youtube.com/watch?v=B-QCq79-Vfw",
    "explanation": "Take the two heaviest from a max heap and push back the difference."
  },
  {
    "id": 3206,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "Take Gifts From the Richest Pile",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/take-gifts-from-the-richest-pile/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Take+Gifts+From+the+Richest+Pile",
    "explanation": "Take the richest pile from a max heap, replace it by its square root, k times."
  },
  {
    "id": 1215,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "Kth Largest Element in an Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XEmy13g1Qxc",
    "explanation": "Min-heap of size K."
  },
  {
    "id": 1347,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/top-k-frequent-elements/",
    "youtubeUrl": "https://www.youtube.com/watch?v=YPTqKIgVk-k",
    "explanation": "Count first, then keep the k most frequent in a heap or in buckets."
  },
  {
    "id": 3207,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "Sort Characters By Frequency",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-characters-by-frequency/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sort+Characters+By+Frequency",
    "explanation": "Count the letters, then output them from the most frequent to the least."
  },
  {
    "id": 3208,
    "step": "Heap",
    "subtopic": "Top K Elements",
    "title": "K Closest Points to Origin",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/k-closest-points-to-origin/",
    "youtubeUrl": "https://www.youtube.com/watch?v=rI2EBUEMfTk",
    "explanation": "Keep the k closest points in a max heap by squared distance."
  },
  {
    "id": 3209,
    "step": "Heap",
    "subtopic": "K-way Merge",
    "title": "Find K Pairs with Smallest Sums",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+K+Pairs+with+Smallest+Sums",
    "explanation": "Start a heap with each first number paired with the first of the other list, then push the next pair."
  },
  {
    "id": 3210,
    "step": "Heap",
    "subtopic": "K-way Merge",
    "title": "Kth Smallest Element in a Sorted Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Kth+Smallest+Element+in+a+Sorted+Matrix",
    "explanation": "Use a heap to merge the rows, or binary search on the value and count smaller numbers."
  },
  {
    "id": 1023,
    "step": "Heap",
    "subtopic": "K-way Merge",
    "title": "Merge k Sorted Lists",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q5a5OiGbT6Q",
    "explanation": "Heap of the k heads; pop the smallest and push its next node."
  },
  {
    "id": 3211,
    "step": "Heap",
    "subtopic": "K-way Merge",
    "title": "Smallest Range Covering Elements from K Lists",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Smallest+Range+Covering+Elements+from+K+Lists",
    "explanation": "Keep one number from each list in a min heap and track the current maximum."
  },
  {
    "id": 1253,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "Meeting Rooms II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/meeting-rooms-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FdzJmTCVyJU",
    "explanation": "Keep the end times in a min heap; reuse a room if the earliest end is not after the next start."
  },
  {
    "id": 3212,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "Reorganize String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reorganize-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2g_b1aYTHeg",
    "explanation": "Always place the two most frequent letters left. It fails if one letter fills more than half."
  },
  {
    "id": 3213,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "Furthest Building You Can Reach",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/furthest-building-you-can-reach/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Furthest+Building+You+Can+Reach",
    "explanation": "Use ladders for the largest climbs: keep them in a min heap and pay bricks for the smallest."
  },
  {
    "id": 3214,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "Maximum Average Pass Ratio",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-average-pass-ratio/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Average+Pass+Ratio",
    "explanation": "Always add the student to the class whose ratio grows the most."
  },
  {
    "id": 3215,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "Single-Threaded CPU",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-threaded-cpu/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RR1n-d4oYqE",
    "explanation": "Sort by start time, push the available tasks into a heap, and take the shortest."
  },
  {
    "id": 3216,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "The Number of the Smallest Unoccupied Chair",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+The+Number+of+the+Smallest+Unoccupied+Chair",
    "explanation": "Keep the free chairs in one heap and the leaving times in another."
  },
  {
    "id": 3217,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "Minimum Cost to Hire K Workers",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-cost-to-hire-k-workers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Cost+to+Hire+K+Workers",
    "explanation": "Sort workers by wage per quality and keep the k smallest qualities in a max heap."
  },
  {
    "id": 3218,
    "step": "Heap",
    "subtopic": "Scheduling",
    "title": "Meeting Rooms III",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/meeting-rooms-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Meeting+Rooms+III",
    "explanation": "Use one heap for free rooms and one for busy rooms by end time."
  },
  {
    "id": 1295,
    "step": "Heap",
    "subtopic": "Two Heaps",
    "title": "Find Median from Data Stream",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/find-median-from-data-stream/",
    "youtubeUrl": "https://www.youtube.com/watch?v=itmhHWaHupI",
    "explanation": "Max-heap left + Min-heap right."
  },
  {
    "id": 3219,
    "step": "Heap",
    "subtopic": "Two Heaps",
    "title": "Finding MK Average",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/finding-mk-average/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Finding+MK+Average",
    "explanation": "Keep the last m numbers in three sorted groups: smallest k, middle, largest k."
  },
  {
    "id": 1121,
    "step": "Greedy",
    "subtopic": "Buy & Sell Stock",
    "title": "Best Time to Buy and Sell Stock",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "youtubeUrl": "https://www.youtube.com/watch?v=excAOvwF_Wk",
    "explanation": "The best sale on any day uses the cheapest price before it, so remember that minimum while scanning."
  },
  {
    "id": 1122,
    "step": "Greedy",
    "subtopic": "Buy & Sell Stock",
    "title": "Best Time to Buy and Sell Stock II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nGJmxkUJQGs",
    "explanation": "Add up every rise from one day to the next."
  },
  {
    "id": 1055,
    "step": "Greedy",
    "subtopic": "Jump Game",
    "title": "Jump Game",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tZAa_jJ3SwQ",
    "explanation": "Track the farthest reachable index; fail if you stand beyond it."
  },
  {
    "id": 1045,
    "step": "Greedy",
    "subtopic": "Jump Game",
    "title": "Jump Game II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7SBVnw7GSTk",
    "explanation": "Count a jump each time the current range ends."
  },
  {
    "id": 1134,
    "step": "Greedy",
    "subtopic": "Gas Station",
    "title": "Gas Station",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/gas-station/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lJwbPZGo05A",
    "explanation": "If the tank goes below 0 at station i, the start must be after i. The total gas must cover the total cost."
  },
  {
    "id": 3220,
    "step": "Greedy",
    "subtopic": "Task Scheduling",
    "title": "Task Scheduler",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/task-scheduler/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s8p8ukTyA2I",
    "explanation": "The most frequent task sets the frame. The idle slots come from its gaps."
  },
  {
    "id": 1056,
    "step": "Greedy",
    "subtopic": "Intervals",
    "title": "Merge Intervals",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/merge-intervals/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2JzRBPFYbKE",
    "explanation": "Sort by start time. Merge current with prev if curr.start <= prev.end."
  },
  {
    "id": 1057,
    "step": "Greedy",
    "subtopic": "Intervals",
    "title": "Insert Interval",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/insert-interval/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xxRE-46OCC8",
    "explanation": "Copy the ones before, merge the overlapping ones, copy the ones after."
  },
  {
    "id": 3221,
    "step": "Greedy",
    "subtopic": "Intervals",
    "title": "Interval List Intersections",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/interval-list-intersections/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Interval+List+Intersections",
    "explanation": "Overlap is from the larger start to the smaller end. Move the interval that ends first."
  },
  {
    "id": 3222,
    "step": "Greedy",
    "subtopic": "Intervals",
    "title": "Divide Intervals Into Minimum Number of Groups",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Divide+Intervals+Into+Minimum+Number+of+Groups",
    "explanation": "The answer is the largest number of intervals open at one time."
  },
  {
    "id": 3223,
    "step": "Greedy",
    "subtopic": "Intervals",
    "title": "Employee Free Time",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/employee-free-time/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Employee+Free+Time",
    "explanation": "Merge everyone's intervals. The gaps between the merged ones are free time."
  },
  {
    "id": 3224,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Flood Fill",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/flood-fill/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Flood+Fill",
    "explanation": "DFS from the start cell to neighbours of the same colour. Stop if the colour is already new."
  },
  {
    "id": 1130,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Surrounded Regions",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/surrounded-regions/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BtdgAys4yMk",
    "explanation": "Save the regions that touch the border and flip the rest."
  },
  {
    "id": 1200,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Number of Islands",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands/",
    "youtubeUrl": "https://www.youtube.com/watch?v=muncqlKJrH0",
    "explanation": "Grid BFS/DFS traversal."
  },
  {
    "id": 3225,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Pacific Atlantic Water Flow",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s-VkcjHqkGI",
    "explanation": "Start from both oceans and move uphill. The answer is the cells reached from both."
  },
  {
    "id": 3226,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Number of Provinces",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-provinces/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ACzkVtewUYA",
    "explanation": "Start a DFS from every unvisited city. Each start is one province."
  },
  {
    "id": 3227,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Max Area of Island",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/max-area-of-island/",
    "youtubeUrl": "https://www.youtube.com/watch?v=iJGr1OtmH0c",
    "explanation": "DFS on each island and count its cells. Keep the largest."
  },
  {
    "id": 3228,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Keys and Rooms",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/keys-and-rooms/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Keys+and+Rooms",
    "explanation": "DFS from room 0 and collect keys. Check that every room was visited."
  },
  {
    "id": 3229,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Number of Enclaves",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-enclaves/",
    "youtubeUrl": "https://www.youtube.com/watch?v=rxKcepXQgU4",
    "explanation": "Sink the land connected to the border, then count what is left."
  },
  {
    "id": 3230,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Number of Closed Islands",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-closed-islands/",
    "youtubeUrl": "https://www.youtube.com/watch?v=X8k48xek8g8",
    "explanation": "Remove the land touching the border, then count the remaining islands."
  },
  {
    "id": 3231,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Count Sub Islands",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-sub-islands/",
    "youtubeUrl": "https://www.youtube.com/watch?v=mLpW3qfbNJ8",
    "explanation": "DFS on grid2 islands. It counts only if every cell is also land in grid1."
  },
  {
    "id": 3232,
    "step": "Graphs",
    "subtopic": "DFS, Islands",
    "title": "Detonate the Maximum Bombs",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/detonate-the-maximum-bombs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8NPbAvVXKR4",
    "explanation": "Draw a directed edge if one bomb reaches another, then DFS from every bomb."
  },
  {
    "id": 3233,
    "step": "Graphs",
    "subtopic": "BFS, Shortest Steps",
    "title": "01 Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/01-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=edXdVwkYHF8",
    "explanation": "Start BFS from all zeros together. The first visit gives the shortest distance."
  },
  {
    "id": 3234,
    "step": "Graphs",
    "subtopic": "BFS, Shortest Steps",
    "title": "Rotting Oranges",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotting-oranges/",
    "youtubeUrl": "https://www.youtube.com/watch?v=yf3oUhkvqA0",
    "explanation": "Start BFS from all rotten oranges together and count the minutes."
  },
  {
    "id": 3235,
    "step": "Graphs",
    "subtopic": "BFS, Shortest Steps",
    "title": "Shortest Path in Binary Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=U5Mw4eyUmw4",
    "explanation": "BFS in 8 directions. The first time you reach the end is the shortest path."
  },
  {
    "id": 1127,
    "step": "Graphs",
    "subtopic": "BFS, Shortest Steps",
    "title": "Word Ladder",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-ladder/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tRPda0rcf8E",
    "explanation": "BFS over words, changing one letter at a time."
  },
  {
    "id": 1133,
    "step": "Graphs",
    "subtopic": "Clone Graph",
    "title": "Clone Graph",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/clone-graph/",
    "youtubeUrl": "https://www.youtube.com/watch?v=mQeF6bN8hMk",
    "explanation": "Keep a map from old node to new node, so that cycles do not loop forever."
  },
  {
    "id": 1207,
    "step": "Graphs",
    "subtopic": "Cycle Detection",
    "title": "Course Schedule",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule/",
    "youtubeUrl": "https://www.youtube.com/watch?v=zQ3zgFypzX4",
    "explanation": "Possible only if the topological order contains every course."
  },
  {
    "id": 1210,
    "step": "Graphs",
    "subtopic": "Cycle Detection",
    "title": "Course Schedule II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WAOfKpxYHR8",
    "explanation": "Return the topological order itself."
  },
  {
    "id": 3236,
    "step": "Graphs",
    "subtopic": "Cycle Detection",
    "title": "Find Eventual Safe States",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-eventual-safe-states/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2gtg3VsDGyc",
    "explanation": "A node is safe if every path from it ends. DFS colours find the nodes that touch a cycle."
  },
  {
    "id": 3237,
    "step": "Graphs",
    "subtopic": "Cycle Detection",
    "title": "All Paths from Source Lead to Destination",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/all-paths-from-source-lead-to-destination/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+All+Paths+from+Source+Lead+to+Destination",
    "explanation": "Every path must end at the destination: no cycles and no other dead ends."
  },
  {
    "id": 1310,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Minimum Height Trees",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-height-trees/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Height+Trees",
    "explanation": "Remove the leaves layer by layer; the last one or two nodes are the answer."
  },
  {
    "id": 3238,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Sequence Reconstruction",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sequence-reconstruction/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sequence+Reconstruction",
    "explanation": "The order is unique only if the queue never holds more than one node."
  },
  {
    "id": 3239,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Parallel Courses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/parallel-courses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Parallel+Courses",
    "explanation": "Topological sort level by level. The number of levels is the answer, or -1 if there is a cycle."
  },
  {
    "id": 3240,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Find All Possible Recipes from Given Supplies",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+All+Possible+Recipes+from+Given+Supplies",
    "explanation": "Treat ingredients as edges and do a topological sort from the supplies."
  },
  {
    "id": 1269,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Alien Dictionary",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/alien-dictionary/",
    "youtubeUrl": "https://www.youtube.com/watch?v=U3N_je7tWAs",
    "explanation": "The first different letter of two neighbouring words gives one edge; then do a topological sort."
  },
  {
    "id": 3241,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Largest Color Value in a Directed Graph",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/largest-color-value-in-a-directed-graph/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xLoDjKczUSk",
    "explanation": "Do a topological sort and keep, for each node, the best count of all 26 colours."
  },
  {
    "id": 3242,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Parallel Courses III",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/parallel-courses-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Parallel+Courses+III",
    "explanation": "Topological sort where a course finishes at its own time plus the latest prerequisite."
  },
  {
    "id": 3243,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Build a Matrix With Conditions",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/build-a-matrix-with-conditions/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Build+a+Matrix+With+Conditions",
    "explanation": "Topologically sort the row rules and the column rules separately, then place each number."
  },
  {
    "id": 1261,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Graph Valid Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/graph-valid-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bXsUuownnoQ",
    "explanation": "A tree has exactly n - 1 edges and no cycle, so union should never join two connected nodes."
  },
  {
    "id": 1323,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Number of Connected Components in an Undirected Graph",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8f1XPm4WOUc",
    "explanation": "Start with n groups and subtract 1 every time a union joins two different groups."
  },
  {
    "id": 3244,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Redundant Connection",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/redundant-connection/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FXWRE67PLL0",
    "explanation": "Join the edges one by one. The edge whose ends are already joined is the answer."
  },
  {
    "id": 3245,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Accounts Merge",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/accounts-merge/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FMwpt_aQOGw",
    "explanation": "Union accounts that share an email, then collect and sort the emails of each group."
  },
  {
    "id": 3246,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Sentence Similarity II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sentence-similarity-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sentence+Similarity+II",
    "explanation": "Union similar words, then check that each pair of words is in the same group."
  },
  {
    "id": 3247,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Most Stones Removed with Same Row or Column",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OwMNX8SPavM",
    "explanation": "Join stones that share a row or column. The answer is stones minus groups."
  },
  {
    "id": 3248,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Regions Cut By Slashes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/regions-cut-by-slashes/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Regions+Cut+By+Slashes",
    "explanation": "Split each cell into 4 triangles and union those that touch. Count the groups."
  },
  {
    "id": 3249,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "The Earliest Moment When Everyone Become Friends",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+The+Earliest+Moment+When+Everyone+Become+Friends",
    "explanation": "Sort by time and union friends. The answer is the time when one group is left."
  },
  {
    "id": 1305,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Number of Islands II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Rn6B-Q4SNyA",
    "explanation": "Add land one at a time and union it with its neighbours."
  },
  {
    "id": 3250,
    "step": "Graphs",
    "subtopic": "Union-Find",
    "title": "Largest Component Size by Common Factor",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/largest-component-size-by-common-factor/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Largest+Component+Size+by+Common+Factor",
    "explanation": "Union each number with its prime factors, then find the largest group."
  },
  {
    "id": 3251,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Network Delay Time",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/network-delay-time/",
    "youtubeUrl": "https://www.youtube.com/watch?v=EaphyqKU4PQ",
    "explanation": "Run Dijkstra from k. The answer is the largest of the shortest times."
  },
  {
    "id": 3252,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Path With Minimum Effort",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/path-with-minimum-effort/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0ytpZyiZFhA",
    "explanation": "Use Dijkstra where the cost of a path is its largest height jump."
  },
  {
    "id": 3253,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Path with Maximum Probability",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/path-with-maximum-probability/",
    "youtubeUrl": "https://www.youtube.com/watch?v=kPsDTGcrzGM",
    "explanation": "Use Dijkstra with a max heap and multiply probabilities instead of adding."
  },
  {
    "id": 3254,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Number of Ways to Arrive at Destination",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_-0mx0SmYxA",
    "explanation": "Run Dijkstra and also count the ways: reset on a shorter time, add on an equal time."
  },
  {
    "id": 3255,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Find the Safest Path in a Grid",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-safest-path-in-a-grid/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+the+Safest+Path+in+a+Grid",
    "explanation": "BFS from all thieves for distances, then find the path whose smallest distance is largest."
  },
  {
    "id": 3256,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Swim in Rising Water",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/swim-in-rising-water/",
    "youtubeUrl": "https://www.youtube.com/watch?v=amvrKlMLuGY",
    "explanation": "Run Dijkstra where the cost of a path is its highest cell."
  },
  {
    "id": 3257,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Minimum Obstacle Removal to Reach Corner",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Obstacle+Removal+to+Reach+Corner",
    "explanation": "0-1 BFS: empty cells cost 0 and go to the front, obstacles cost 1 and go to the back."
  },
  {
    "id": 3258,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Second Minimum Time to Reach Destination",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/second-minimum-time-to-reach-destination/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Second+Minimum+Time+to+Reach+Destination",
    "explanation": "Run BFS and keep the two smallest different distances, then add the waiting at red lights."
  },
  {
    "id": 3259,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Minimum Time to Visit a Cell In a Grid",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Time+to+Visit+a+Cell+In+a+Grid",
    "explanation": "Dijkstra with waiting: step back and forth, so arrival may be one later to match odd or even."
  },
  {
    "id": 3260,
    "step": "Graphs",
    "subtopic": "Dijkstra",
    "title": "Minimum Weighted Subgraph With the Required Paths",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Weighted+Subgraph+With+the+Required+Paths",
    "explanation": "Run Dijkstra from both sources, and from dest on reversed edges. Try each node as the meeting point."
  },
  {
    "id": 3261,
    "step": "Graphs",
    "subtopic": "Bellman-Ford",
    "title": "Cheapest Flights Within K Stops",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9XybHVqTHcQ",
    "explanation": "Relax all edges k plus 1 times, using a copy of the last round's prices."
  },
  {
    "id": 3262,
    "step": "Dynamic Programming",
    "subtopic": "1D Fibonacci Style",
    "title": "Fibonacci Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/fibonacci-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=kvRjNm4rVBE",
    "explanation": "Each number needs only the last two, so keep two variables."
  },
  {
    "id": 1070,
    "step": "Dynamic Programming",
    "subtopic": "1D Fibonacci Style",
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/climbing-stairs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=mLfjzJsN8us",
    "explanation": "Fibonacci DP transition."
  },
  {
    "id": 3263,
    "step": "Dynamic Programming",
    "subtopic": "1D Fibonacci Style",
    "title": "Min Cost Climbing Stairs",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/min-cost-climbing-stairs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ktmzAZWkEZ0",
    "explanation": "Cost to reach a step is the smaller of the last two totals plus the cost."
  },
  {
    "id": 1198,
    "step": "Dynamic Programming",
    "subtopic": "1D Fibonacci Style",
    "title": "House Robber",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber/",
    "youtubeUrl": "https://www.youtube.com/watch?v=GrMBfJNk_NY",
    "explanation": "Take this one plus the best up to i - 2, or skip it."
  },
  {
    "id": 1213,
    "step": "Dynamic Programming",
    "subtopic": "1D Fibonacci Style",
    "title": "House Robber II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3WaxQMELSkw",
    "explanation": "Solve twice: without the first house and without the last one."
  },
  {
    "id": 3264,
    "step": "Dynamic Programming",
    "subtopic": "1D Fibonacci Style",
    "title": "Delete and Earn",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-and-earn/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7FCemBxvGw0",
    "explanation": "Taking a value removes its neighbours, so it is House Robber on the sum per value."
  },
  {
    "id": 1091,
    "step": "Dynamic Programming",
    "subtopic": "1D Fibonacci Style",
    "title": "Decode Ways",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/decode-ways/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6aEyTjOwlJU",
    "explanation": "Ways at i = ways using one digit (if it is not 0) + ways using two digits (if 10 to 26)."
  },
  {
    "id": 1053,
    "step": "Dynamic Programming",
    "subtopic": "Kadane's Algorithm",
    "title": "Maximum Subarray",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=5WZl3MMT0Eg",
    "explanation": "sum += num, max_sum = max(max_sum, sum). Reset sum = 0 if sum < 0."
  },
  {
    "id": 1062,
    "step": "Dynamic Programming",
    "subtopic": "Grid Paths",
    "title": "Unique Paths",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-paths/",
    "youtubeUrl": "https://www.youtube.com/watch?v=sdE0A2Oxofw",
    "explanation": "dp[i][j] = dp[i-1][j] + dp[i][j-1]."
  },
  {
    "id": 1063,
    "step": "Dynamic Programming",
    "subtopic": "Grid Paths",
    "title": "Unique Paths II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-paths-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TmhpgXScLyY",
    "explanation": "The same as unique paths, but an obstacle contributes 0."
  },
  {
    "id": 1064,
    "step": "Dynamic Programming",
    "subtopic": "Grid Paths",
    "title": "Minimum Path Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_rgTlyky1uQ",
    "explanation": "Cell value plus the smaller of top and left."
  },
  {
    "id": 1120,
    "step": "Dynamic Programming",
    "subtopic": "Grid Paths",
    "title": "Triangle",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/triangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=SrP-PiLSYC0",
    "explanation": "Work from the bottom row up."
  },
  {
    "id": 3265,
    "step": "Dynamic Programming",
    "subtopic": "Grid Paths",
    "title": "Minimum Falling Path Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-falling-path-sum/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Falling+Path+Sum",
    "explanation": "Each cell adds the smallest of the three cells above it."
  },
  {
    "id": 1221,
    "step": "Dynamic Programming",
    "subtopic": "Grid Paths",
    "title": "Maximal Square",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximal-square/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6X7Ha2PrDmM",
    "explanation": "1 + the smallest of top, left and diagonal."
  },
  {
    "id": 3266,
    "step": "Dynamic Programming",
    "subtopic": "Grid Paths",
    "title": "Count Square Submatrices with All Ones",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-square-submatrices-with-all-ones/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+Square+Submatrices+with+All+Ones",
    "explanation": "The largest square ending at a cell is 1 plus the smallest of its three neighbours. Add them all."
  },
  {
    "id": 1322,
    "step": "Dynamic Programming",
    "subtopic": "Coin Change",
    "title": "Coin Change",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/coin-change/",
    "youtubeUrl": "https://www.youtube.com/watch?v=myPeWb3Y68A",
    "explanation": "Fewest coins for each amount; a coin can be reused."
  },
  {
    "id": 3267,
    "step": "Dynamic Programming",
    "subtopic": "Coin Change",
    "title": "Combination Sum IV",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum-iv/",
    "youtubeUrl": "https://www.youtube.com/watch?v=dw2nMCxG0ik",
    "explanation": "Order matters, so loop over the target outside and the numbers inside."
  },
  {
    "id": 3268,
    "step": "Dynamic Programming",
    "subtopic": "Coin Change",
    "title": "Coin Change II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/coin-change-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=HgyouUi11zk",
    "explanation": "Order does not matter, so loop over the coins outside and the amount inside."
  },
  {
    "id": 3269,
    "step": "Dynamic Programming",
    "subtopic": "Subset Sum",
    "title": "Partition Equal Subset Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7win3dcgo3k",
    "explanation": "Check whether some numbers add up to half of the total (0/1 knapsack)."
  },
  {
    "id": 3270,
    "step": "Dynamic Programming",
    "subtopic": "Subset Sum",
    "title": "Target Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/target-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=b3GD8263-PQ",
    "explanation": "The plus group must sum to (total + target) / 2, so count subsets with that sum."
  },
  {
    "id": 1139,
    "step": "Dynamic Programming",
    "subtopic": "Word Break",
    "title": "Word Break",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-break/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Sx9NNgInc3A",
    "explanation": "Try every prefix that is in the dictionary and remember the indices that already failed."
  },
  {
    "id": 1140,
    "step": "Dynamic Programming",
    "subtopic": "Word Break",
    "title": "Word Break II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-break-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Word+Break+II",
    "explanation": "For each index, store all sentences that can be made from the rest of the string."
  },
  {
    "id": 3271,
    "step": "Dynamic Programming",
    "subtopic": "Longest Common Subsequence",
    "title": "Longest Common Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-common-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-zI4mrF2Pb4",
    "explanation": "If the letters match, take the diagonal plus 1. If not, take the better of top and left."
  },
  {
    "id": 3272,
    "step": "Dynamic Programming",
    "subtopic": "Longest Common Subsequence",
    "title": "Delete Operation for Two Strings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-operation-for-two-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=yMnH0jrir0Q",
    "explanation": "Keep the longest common subsequence. Everything else is deleted from both words."
  },
  {
    "id": 1072,
    "step": "Dynamic Programming",
    "subtopic": "Edit Distance",
    "title": "Edit Distance",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/edit-distance/",
    "youtubeUrl": "https://www.youtube.com/watch?v=fJaKO8FbDdo",
    "explanation": "1 + min(insert, delete, replace)."
  },
  {
    "id": 1300,
    "step": "Dynamic Programming",
    "subtopic": "Longest Increasing Subsequence",
    "title": "Longest Increasing Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=on2hvxBXJH4",
    "explanation": "Extend the best chain that ends in a smaller value."
  },
  {
    "id": 1354,
    "step": "Dynamic Programming",
    "subtopic": "Longest Increasing Subsequence",
    "title": "Russian Doll Envelopes",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/russian-doll-envelopes/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Russian+Doll+Envelopes",
    "explanation": "Sort by width going up and height going down, then find the longest increasing subsequence of heights."
  },
  {
    "id": 3273,
    "step": "Dynamic Programming",
    "subtopic": "Longest Increasing Subsequence",
    "title": "Minimum Number of Removals to Make Mountain Array",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Number+of+Removals+to+Make+Mountain+Array",
    "explanation": "For each peak, combine the LIS from the left with the LIS from the right."
  },
  {
    "id": 3274,
    "step": "Dynamic Programming",
    "subtopic": "Longest Increasing Subsequence",
    "title": "Longest Increasing Subsequence II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-subsequence-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Longest+Increasing+Subsequence+II",
    "explanation": "Use a segment tree over values to get the best length among values within k below."
  },
  {
    "id": 1096,
    "step": "Dynamic Programming",
    "subtopic": "Catalan Numbers",
    "title": "Unique Binary Search Trees",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-binary-search-trees/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Ox0TenN3Zpg",
    "explanation": "Each number can be the root: multiply the number of left trees by the number of right trees and add up."
  },
  {
    "id": 1095,
    "step": "Dynamic Programming",
    "subtopic": "Catalan Numbers",
    "title": "Unique Binary Search Trees II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-binary-search-trees-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=m907FlQa2Yc",
    "explanation": "Try every number as the root and combine every left tree with every right tree."
  },
  {
    "id": 1241,
    "step": "Dynamic Programming",
    "subtopic": "Catalan Numbers",
    "title": "Different Ways to Add Parentheses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/different-ways-to-add-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Different+Ways+to+Add+Parentheses",
    "explanation": "Split at every operator, solve both sides, and combine all pairs of results."
  },
  {
    "id": 1312,
    "step": "Dynamic Programming",
    "subtopic": "Interval DP",
    "title": "Burst Balloons",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/burst-balloons/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Yz4LlDSlkns",
    "explanation": "Choose the balloon that bursts LAST in each range."
  },
  {
    "id": 3275,
    "step": "Dynamic Programming",
    "subtopic": "Interval DP",
    "title": "Remove Boxes",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/remove-boxes/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+Boxes",
    "explanation": "dp[l][r][k]: k is how many boxes equal to box l are attached on its left."
  },
  {
    "id": 1225,
    "step": "Design",
    "subtopic": "Stack, Queue & HashMap",
    "title": "Implement Stack using Queues",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/implement-stack-using-queues/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "After each push, rotate the queue so the new element comes to the front."
  },
  {
    "id": 1232,
    "step": "Design",
    "subtopic": "Stack, Queue & HashMap",
    "title": "Implement Queue using Stacks",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "Refill the output stack from the input stack only when it is empty."
  },
  {
    "id": 3276,
    "step": "Design",
    "subtopic": "Stack, Queue & HashMap",
    "title": "Design HashMap",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/design-hashmap/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cNWsgbKwwoU",
    "explanation": "Use an array of buckets, each a small list of key and value pairs."
  },
  {
    "id": 3277,
    "step": "Design",
    "subtopic": "Stack, Queue & HashMap",
    "title": "Design Circular Queue",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-circular-queue/",
    "youtubeUrl": "https://www.youtube.com/watch?v=aBbsfn863oA",
    "explanation": "Use a fixed array with a front index and a size, and wrap around with %."
  },
  {
    "id": 3278,
    "step": "Design",
    "subtopic": "Stack, Queue & HashMap",
    "title": "Design Circular Deque",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-circular-deque/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Circular+Deque",
    "explanation": "A circular array works from both ends: move the front back with (front - 1 + k) % k."
  },
  {
    "id": 3279,
    "step": "Design",
    "subtopic": "Stack, Queue & HashMap",
    "title": "Design a Stack With Increment Operation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-a-stack-with-increment-operation/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+a+Stack+With+Increment+Operation",
    "explanation": "Store the increment only at index k - 1 and pass it down when you pop."
  },
  {
    "id": 3280,
    "step": "Design",
    "subtopic": "Iterators & Encoding",
    "title": "Design Compressed String Iterator",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/design-compressed-string-iterator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Compressed+String+Iterator",
    "explanation": "Store the current letter and how many are left. Read the next number when it reaches 0."
  },
  {
    "id": 1251,
    "step": "Design",
    "subtopic": "Iterators & Encoding",
    "title": "Flatten 2D Vector",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flatten-2d-vector/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Flatten+2D+Vector",
    "explanation": "Keep a row and a column index, and skip empty rows before each read."
  },
  {
    "id": 1271,
    "step": "Design",
    "subtopic": "Iterators & Encoding",
    "title": "Encode and Decode Strings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/encode-and-decode-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=B1k_sxOSgv8",
    "explanation": "Write each string as its length, a separator, then the text, so any character is safe inside it."
  },
  {
    "id": 1341,
    "step": "Design",
    "subtopic": "Iterators & Encoding",
    "title": "Flatten Nested List Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flatten-nested-list-iterator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Flatten+Nested+List+Iterator",
    "explanation": "Keep a stack of items; when the top is a list, replace it with its contents in reverse order."
  },
  {
    "id": 3281,
    "step": "Design",
    "subtopic": "Iterators & Encoding",
    "title": "RLE Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rle-iterator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+RLE+Iterator",
    "explanation": "Keep the current pair index and how many of it are used. Skip pairs that run out."
  },
  {
    "id": 3282,
    "step": "Design",
    "subtopic": "Array & Hash Design",
    "title": "Insert Delete GetRandom O(1)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/insert-delete-getrandom-o1/",
    "youtubeUrl": "https://www.youtube.com/watch?v=j4KwhBziOpg",
    "explanation": "Keep an array and a map to positions. To delete, swap with the last item."
  },
  {
    "id": 3283,
    "step": "Design",
    "subtopic": "Array & Hash Design",
    "title": "Design Phone Directory",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-phone-directory/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Phone+Directory",
    "explanation": "Keep the free numbers in a set, or in a queue with a used array."
  },
  {
    "id": 3284,
    "step": "Design",
    "subtopic": "Array & Hash Design",
    "title": "Smallest Number in Infinite Set",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/smallest-number-in-infinite-set/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Smallest+Number+in+Infinite+Set",
    "explanation": "Keep the next new number and an ordered set of the numbers put back."
  },
  {
    "id": 3285,
    "step": "Design",
    "subtopic": "Array & Hash Design",
    "title": "Product of the Last K Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/product-of-the-last-k-numbers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Product+of+the+Last+K+Numbers",
    "explanation": "Keep prefix products and clear them at a 0. Divide to get the last k."
  },
  {
    "id": 3286,
    "step": "Design",
    "subtopic": "Array & Hash Design",
    "title": "Design Most Recently Used Queue",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-most-recently-used-queue/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Most+Recently+Used+Queue",
    "explanation": "Take out the kth item and add it at the end. Square root blocks make it faster."
  },
  {
    "id": 3287,
    "step": "Design",
    "subtopic": "Array & Hash Design",
    "title": "Snapshot Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/snapshot-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Snapshot+Array",
    "explanation": "For each index store (snap id, value) only when it changes, then binary search."
  },
  {
    "id": 3288,
    "step": "Design",
    "subtopic": "Array & Hash Design",
    "title": "Detect Squares",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/detect-squares/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bahebearrDc",
    "explanation": "Pick each point on the same diagonal as the query and multiply the counts of the other two corners."
  },
  {
    "id": 1359,
    "step": "Design",
    "subtopic": "Time & Streams",
    "title": "Logger Rate Limiter",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/logger-rate-limiter/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Logger+Rate+Limiter",
    "explanation": "Store the last printed time of each message and print only if at least 10 seconds have passed."
  },
  {
    "id": 3289,
    "step": "Design",
    "subtopic": "Time & Streams",
    "title": "Design Hit Counter",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-hit-counter/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Hit+Counter",
    "explanation": "Keep the hits in a queue and remove those older than 300 seconds."
  },
  {
    "id": 3290,
    "step": "Design",
    "subtopic": "Time & Streams",
    "title": "Time Based Key-Value Store",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/time-based-key-value-store/",
    "youtubeUrl": "https://www.youtube.com/watch?v=fu2cD_6E8Hw",
    "explanation": "Times come in order, so keep a list per key and binary search it."
  },
  {
    "id": 3291,
    "step": "Design",
    "subtopic": "Time & Streams",
    "title": "Tweet Counts Per Frequency",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/tweet-counts-per-frequency/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Tweet+Counts+Per+Frequency",
    "explanation": "Keep the sorted times per tweet and count each one into its time chunk."
  },
  {
    "id": 3292,
    "step": "Design",
    "subtopic": "Time & Streams",
    "title": "Stock Price Fluctuation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/stock-price-fluctuation/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Stock+Price+Fluctuation",
    "explanation": "Keep a map from time to price and an ordered count of the prices."
  },
  {
    "id": 1208,
    "step": "Design",
    "subtopic": "Tries",
    "title": "Implement Trie (Prefix Tree)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/implement-trie-prefix-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=dBGUmUQhjaM",
    "explanation": "TrieNode links[26] array."
  },
  {
    "id": 1211,
    "step": "Design",
    "subtopic": "Tries",
    "title": "Design Add and Search Words Data Structure",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BTf05gs_8iU",
    "explanation": "Use a trie; for \".\", try every child."
  },
  {
    "id": 3293,
    "step": "Design",
    "subtopic": "Tries",
    "title": "Design Search Autocomplete System",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/design-search-autocomplete-system/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Search+Autocomplete+System",
    "explanation": "Store sentences in a trie and return the top 3 for the letters typed so far."
  },
  {
    "id": 1146,
    "step": "Design",
    "subtopic": "Caches",
    "title": "LRU Cache",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lru-cache/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7ABFKPK2hD4",
    "explanation": "Hash map plus doubly linked list; move a key to the front on every use."
  },
  {
    "id": 3294,
    "step": "Design",
    "subtopic": "Caches",
    "title": "LFU Cache",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/lfu-cache/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0PSB9y8ehbk",
    "explanation": "Keep a list for each frequency and remember the smallest frequency."
  },
  {
    "id": 3295,
    "step": "Design",
    "subtopic": "Caches",
    "title": "All O`one Data Structure",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/all-oone-data-structure/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+All+O%60one+Data+Structure",
    "explanation": "Keep buckets of equal counts in a doubly linked list, with a map from key to bucket."
  },
  {
    "id": 1353,
    "step": "Design",
    "subtopic": "Simulation & Ranges",
    "title": "Design Snake Game",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-snake-game/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Snake+Game",
    "explanation": "A deque holds the snake's body and a set checks collisions; remove the tail before testing the new head."
  },
  {
    "id": 3296,
    "step": "Design",
    "subtopic": "Simulation & Ranges",
    "title": "Range Module",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/range-module/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Range+Module",
    "explanation": "Keep separate intervals in an ordered map, and merge or cut them on each update."
  },
  {
    "id": 3297,
    "step": "Design",
    "subtopic": "Simulation & Ranges",
    "title": "Design a Text Editor",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/design-a-text-editor/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+a+Text+Editor",
    "explanation": "Keep two stacks: the text on the left of the cursor and the text on the right."
  },
  {
    "id": 3298,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "Binary Search",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-search/",
    "youtubeUrl": "https://www.youtube.com/watch?v=MHf6awe89xw",
    "explanation": "Look at the middle and drop the half that cannot hold the target."
  },
  {
    "id": 1035,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "Search Insert Position",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/search-insert-position/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6zhGS79oQ4k",
    "explanation": "Identical to lower bound binary search."
  },
  {
    "id": 1278,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "First Bad Version",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/first-bad-version/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+First+Bad+Version",
    "explanation": "Find the first true: if mid is bad, keep it and go left; otherwise go right."
  },
  {
    "id": 3299,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "Guess Number Higher or Lower",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/guess-number-higher-or-lower/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xW4QsTtaCa4",
    "explanation": "Go left or right by the answer of guess(mid), as in normal binary search."
  },
  {
    "id": 1069,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "Sqrt(x)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/sqrtx/",
    "youtubeUrl": "https://www.youtube.com/watch?v=zdMhGxRWutQ",
    "explanation": "BS range [1, N]. Check mid * mid <= N."
  },
  {
    "id": 3300,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "Kth Missing Positive Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/kth-missing-positive-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=uZ0N_hZpyps",
    "explanation": "Missing numbers before index i are arr[i] - i - 1. Binary search on that."
  },
  {
    "id": 3301,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "Single Element in a Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=AZOmHuHadxQ",
    "explanation": "Before the single number, pairs start at even positions. After it, they start at odd ones."
  },
  {
    "id": 1074,
    "step": "Binary Search",
    "subtopic": "Sorted Array Search",
    "title": "Search a 2D Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-a-2d-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZYpYur0znng",
    "explanation": "Treat the matrix as one long sorted array."
  },
  {
    "id": 1034,
    "step": "Binary Search",
    "subtopic": "First & Last Position",
    "title": "Find First and Last Position of Element in Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=hjR1IYVx9lY",
    "explanation": "Binary search lower bound and upper bound - 1."
  },
  {
    "id": 3302,
    "step": "Binary Search",
    "subtopic": "First & Last Position",
    "title": "Find K Closest Elements",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-k-closest-elements/",
    "youtubeUrl": "https://www.youtube.com/watch?v=o-YDQzHoaKM",
    "explanation": "Binary search the left edge of a window of size k."
  },
  {
    "id": 1033,
    "step": "Binary Search",
    "subtopic": "Rotated Array & Peak",
    "title": "Search in Rotated Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=r3pMQ8-Ad5s",
    "explanation": "Identify sorted half (left/right) and check target bounds."
  },
  {
    "id": 1081,
    "step": "Binary Search",
    "subtopic": "Rotated Array & Peak",
    "title": "Search in Rotated Sorted Array II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=w2G2W8l__pc",
    "explanation": "If arr[low] == arr[mid] == arr[high], low++ and high--."
  },
  {
    "id": 1153,
    "step": "Binary Search",
    "subtopic": "Rotated Array & Peak",
    "title": "Find Minimum in Rotated Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nhEMDKMB44g",
    "explanation": "Pick sorted half's min element and eliminate sorted half."
  },
  {
    "id": 1162,
    "step": "Binary Search",
    "subtopic": "Rotated Array & Peak",
    "title": "Find Peak Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-peak-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cXxmbemS6XM",
    "explanation": "If arr[mid] < arr[mid+1], peak is in right half; else left."
  },
  {
    "id": 3303,
    "step": "Binary Search",
    "subtopic": "Rotated Array & Peak",
    "title": "Peak Index in a Mountain Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Peak+Index+in+a+Mountain+Array",
    "explanation": "If the next number is larger you are going up, so the peak is on the right."
  },
  {
    "id": 3304,
    "step": "Binary Search",
    "subtopic": "Rotated Array & Peak",
    "title": "Find in Mountain Array",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/find-in-mountain-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+in+Mountain+Array",
    "explanation": "Find the peak, search the rising side first, then the falling side."
  },
  {
    "id": 3305,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Koko Eating Bananas",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/koko-eating-bananas/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qyfekrNni90",
    "explanation": "Guess a speed and add up the hours. Find the smallest speed that is in time."
  },
  {
    "id": 3306,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Capacity To Ship Packages Within D Days",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    "youtubeUrl": "https://www.youtube.com/watch?v=MG-Ac4TAvTY",
    "explanation": "Guess a capacity and count the days. Start from the heaviest package."
  },
  {
    "id": 3307,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Minimum Number of Days to Make m Bouquets",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TXAuxeYBTdg",
    "explanation": "Guess a day and count the bouquets from flowers next to each other."
  },
  {
    "id": 3308,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Minimum Limit of Balls in a Bag",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Limit+of+Balls+in+a+Bag",
    "explanation": "Guess the largest bag size. A bag of n needs (n - 1) / size splits."
  },
  {
    "id": 3309,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Minimized Maximum of Products Distributed to Any Store",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimized+Maximum+of+Products+Distributed+to+Any+Store",
    "explanation": "Guess the maximum per store and count the stores needed, rounding up."
  },
  {
    "id": 3310,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Maximum Candies Allocated to K Children",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-candies-allocated-to-k-children/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Candies+Allocated+to+K+Children",
    "explanation": "Guess the pile size and count how many children it can serve."
  },
  {
    "id": 3311,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Split Array Largest Sum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/split-array-largest-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=thUd_WJn6wk",
    "explanation": "Guess the largest allowed sum and check how many parts it needs."
  },
  {
    "id": 3312,
    "step": "Binary Search",
    "subtopic": "Search on Answer",
    "title": "Minimize Max Distance to Gas Station",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimize-max-distance-to-gas-station/",
    "youtubeUrl": "https://www.youtube.com/watch?v=kMSBvlZ-_HA",
    "explanation": "Guess the distance and count the stations needed. Search on decimals."
  },
  {
    "id": 1004,
    "step": "Binary Search",
    "subtopic": "Median of Two Arrays",
    "title": "Median of Two Sorted Arrays",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NTop3VTjmxk",
    "explanation": "Partition smaller array using BS such that left half max <= right half min."
  },
  {
    "id": 1344,
    "step": "Two Pointers",
    "subtopic": "String Reversal",
    "title": "Reverse String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_d0T_2Lk2qA",
    "explanation": "Swap the first and last characters and walk inwards until the two ends meet."
  },
  {
    "id": 1345,
    "step": "Two Pointers",
    "subtopic": "String Reversal",
    "title": "Reverse Vowels of a String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-vowels-of-a-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reverse+Vowels+of+a+String",
    "explanation": "The same as reversing a string, but each index jumps over letters that are not vowels."
  },
  {
    "id": 3011,
    "step": "Two Pointers",
    "subtopic": "String Reversal",
    "title": "Reverse String II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-string-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reverse+String+II",
    "explanation": "Jump 2k at a time and reverse only the first k of each block."
  },
  {
    "id": 1151,
    "step": "Two Pointers",
    "subtopic": "String Reversal",
    "title": "Reverse Words in a String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-words-in-a-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reverse+Words+in+a+String",
    "explanation": "stringstream splits on spaces for you and skips the extra ones."
  },
  {
    "id": 1026,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Remove Duplicates from Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=37E9ckMDdTk",
    "explanation": "Two pointers i and j. Copy unique elements to index i."
  },
  {
    "id": 1027,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Remove Element",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Pcd1ii9P9ZI",
    "explanation": "Copy only the elements you want to keep to the front."
  },
  {
    "id": 1283,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Move Zeroes",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/move-zeroes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Pointer k for zeroes. Swap non-zero element with arr[k]."
  },
  {
    "id": 3003,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Sort Array By Parity",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/sort-array-by-parity/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sort+Array+By+Parity",
    "explanation": "Move every even number to the front in one pass."
  },
  {
    "id": 1075,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Sort Colors",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-colors/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tp8JIuCXBaU",
    "explanation": "Keep three zones: 0s on the left, 2s on the right, and 1s between them."
  },
  {
    "id": 1080,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Remove Duplicates from Sorted Array II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ycAq8iqh0TI",
    "explanation": "Keep an element if it is different from the one two places before the write position."
  },
  {
    "id": 3313,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "String Compression",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/string-compression/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+String+Compression",
    "explanation": "Read each group of equal letters, write the letter and its count, using separate read and write positions."
  },
  {
    "id": 3314,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Separate Black and White Balls",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/separate-black-and-white-balls/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Separate+Black+and+White+Balls",
    "explanation": "Each white ball must pass every black ball before it, so add up the black balls seen so far."
  },
  {
    "id": 3315,
    "step": "Two Pointers",
    "subtopic": "In-place Array Changes",
    "title": "Move Pieces to Obtain a String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/move-pieces-to-obtain-a-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Move+Pieces+to+Obtain+a+String",
    "explanation": "Ignore the blanks: the L and R order must match, L can only move left and R only right."
  },
  {
    "id": 1141,
    "step": "Two Pointers",
    "subtopic": "Fast & Slow",
    "title": "Linked List Cycle",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wiOo4DC5GGA",
    "explanation": "Floyd's Tortoise & Hare algorithm."
  },
  {
    "id": 1202,
    "step": "Two Pointers",
    "subtopic": "Fast & Slow",
    "title": "Happy Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/happy-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ljz85bxOYJ0",
    "explanation": "Replace the number by the sum of squared digits; if a value repeats, it will never reach 1."
  },
  {
    "id": 1287,
    "step": "Two Pointers",
    "subtopic": "Fast & Slow",
    "title": "Find the Duplicate Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-duplicate-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wjYnzkAhcNk",
    "explanation": "Treat values as next pointers; the start of the cycle is the repeated number."
  },
  {
    "id": 3316,
    "step": "Two Pointers",
    "subtopic": "Fixed Gap",
    "title": "Middle of the Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7LjQ57RqgEc",
    "explanation": "Move slow one step and fast two steps. When fast ends, slow is in the middle."
  },
  {
    "id": 1019,
    "step": "Two Pointers",
    "subtopic": "Fixed Gap",
    "title": "Remove Nth Node From End of List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3kMKYQ2wNIU",
    "explanation": "Fast pointer N steps ahead."
  },
  {
    "id": 3317,
    "step": "Two Pointers",
    "subtopic": "Fixed Gap",
    "title": "Delete the Middle Node of a Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ePpV-_pfOeI",
    "explanation": "Use slow and fast, but keep the node before slow so you can unlink the middle."
  },
  {
    "id": 3318,
    "step": "Two Pointers",
    "subtopic": "Backspace Compare",
    "title": "Backspace String Compare",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/backspace-string-compare/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Backspace+String+Compare",
    "explanation": "Compare from the end and skip one letter for every # you pass."
  },
  {
    "id": 1005,
    "step": "Two Pointers",
    "subtopic": "Expand from Center",
    "title": "Longest Palindromic Substring",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-palindromic-substring/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XYQecbcd6_c",
    "explanation": "Expand around every centre, once for odd and once for even length."
  },
  {
    "id": 3319,
    "step": "Two Pointers",
    "subtopic": "Expand from Center",
    "title": "Palindromic Substrings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/palindromic-substrings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=4RACzI5-du8",
    "explanation": "Every palindrome has a center. Expand from each letter and from each gap between letters."
  },
  {
    "id": 1001,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "Two Sum",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UXDSeD9mN-k",
    "explanation": "For each number, ask whether target - number was already seen. A hash map answers that in one step."
  },
  {
    "id": 3007,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "Squares of a Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/squares-of-a-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FPCZsG_AkUg",
    "explanation": "The biggest square is always at one of the two ends."
  },
  {
    "id": 1349,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "Intersection of Two Arrays",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-arrays/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Intersection+of+Two+Arrays",
    "explanation": "Put one array in a set and look up the other one in it."
  },
  {
    "id": 3320,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "Is Subsequence",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/is-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=99RVfqklbCE",
    "explanation": "Walk through t once and move a pointer in s each time the letters match."
  },
  {
    "id": 1167,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "Two Sum II - Input Array Is Sorted",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cQ1Oz4ckceM",
    "explanation": "Too small: move left forward. Too big: move right back."
  },
  {
    "id": 1011,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "Container With Most Water",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/container-with-most-water/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UuiTKBwPgAo",
    "explanation": "Always move the shorter wall."
  },
  {
    "id": 3321,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "Boats to Save People",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/boats-to-save-people/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XbaxWuHIWUs",
    "explanation": "Sort, then pair the heaviest person with the lightest one if they fit."
  },
  {
    "id": 1015,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "3Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=DhFh8Kw7ymk",
    "explanation": "Sort array. Fix i, use two pointers j and k for target -nums[i]."
  },
  {
    "id": 1016,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "3Sum Closest",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum-closest/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+3Sum+Closest",
    "explanation": "Sort, fix one number, and close in on the target from both ends."
  },
  {
    "id": 1259,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "3Sum Smaller",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum-smaller/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+3Sum+Smaller",
    "explanation": "Sort and fix one number; if the sum is small enough, every pair between left and right counts, so add right - left."
  },
  {
    "id": 1018,
    "step": "Two Pointers",
    "subtopic": "Converging Pointers",
    "title": "4Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/4sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eD95WRfh81c",
    "explanation": "Fix pointers i and j, use two pointers k and l. Skip duplicates."
  }
];

// Questions that were in My Sheet before but are not in it now. Their old ticks are ignored.
const customRemovedIds = new Set([1007, 1010, 1014, 1029, 1030, 1036, 1038, 1042, 1044, 1047, 1050, 1052, 1058, 1087, 1089, 1093, 1097, 1099, 1106, 1107, 1108, 1109, 1111, 1112, 1113, 1115, 1116, 1117, 1118, 1119, 1123, 1126, 1128, 1129, 1132, 1135, 1138, 1142, 1144, 1147, 1148, 1149, 1154, 1156, 1157, 1158, 1159, 1161, 1163, 1164, 1166, 1169, 1170, 1171, 1172, 1174, 1175, 1176, 1177, 1178, 1180, 1181, 1182, 1183, 1184, 1185, 1186, 1187, 1188, 1190, 1192, 1193, 1194, 1195, 1196, 1197, 1201, 1203, 1204, 1205, 1216, 1218, 1220, 1222, 1228, 1229, 1233, 1237, 1240, 1243, 1244, 1245, 1246, 1247, 1248, 1249, 1250, 1252, 1254, 1255, 1256, 1258, 1260, 1262, 1263, 1264, 1265, 1266, 1267, 1270, 1272, 1273, 1275, 1276, 1277, 1279, 1280, 1281, 1282, 1284, 1285, 1286, 1288, 1291, 1293, 1294, 1296, 1298, 1302, 1303, 1304, 1306, 1307, 1308, 1309, 1311, 1313, 1314, 1315, 1316, 1317, 1318, 1320, 1321, 1324, 1325, 1326, 1327, 1329, 1330, 1331, 1332, 1333, 1335, 1336, 1339, 1340, 1343, 1348, 1350, 1351, 1352, 1355, 1356, 1357, 1358, 1360, 3001, 3005, 3006, 3008, 3009, 3010, 3012, 3013, 3014, 3015, 3016, 3017, 3018, 3019, 3020, 3021, 3022, 3023, 3024]);
