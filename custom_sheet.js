// My Sheet (LeetCode list nbs25p6v + company-asked basics) - 385 questions, no repeats.
// Order: basics (array, string, logical) first, Binary Search and Two Pointers last.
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
    "id": 1027,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Remove Element",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Pcd1ii9P9ZI",
    "explanation": "Copy only the elements you want to keep to the front.",
    "askedAt": [
      "IBM",
      "Infosys"
    ]
  },
  {
    "id": 3001,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Find Closest Number to Zero",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-closest-number-to-zero/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+Closest+Number+to+Zero",
    "explanation": "Compare absolute values and keep the positive number on a tie.",
    "askedAt": [
      "Tiger Analytics"
    ]
  },
  {
    "id": 1303,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Range Sum Query - Immutable",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/range-sum-query-immutable/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2pndAmo_sMA",
    "explanation": "If prefix[i] is the sum of the first i numbers, any range is one subtraction.",
    "askedAt": [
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
    "id": 1066,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Plus One",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/plus-one/",
    "youtubeUrl": "https://www.youtube.com/watch?v=jIaA8boiG1s",
    "explanation": "Only 9s pass the carry on, so stop at the first digit that is not 9.",
    "askedAt": [
      "Zoho",
      "Visa",
      "Intuit"
    ]
  },
  {
    "id": 1349,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Intersection of Two Arrays",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-arrays/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Intersection+of+Two+Arrays",
    "explanation": "Put one array in a set and look up the other one in it.",
    "askedAt": [
      "Zoho",
      "Accenture"
    ]
  },
  {
    "id": 1350,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Intersection of Two Arrays II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-arrays-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Intersection+of+Two+Arrays+II",
    "explanation": "Count the values of one array, then use the counts up with the other.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3003,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Sort Array By Parity",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/sort-array-by-parity/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sort+Array+By+Parity",
    "explanation": "Move every even number to the front in one pass.",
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
    "id": 3005,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Minimum Absolute Difference",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-absolute-difference/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Absolute+Difference",
    "explanation": "After sorting, the closest pairs are always neighbours.",
    "askedAt": [
      "Oracle",
      "IBM"
    ]
  },
  {
    "id": 3006,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Lucky Numbers in a Matrix",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/lucky-numbers-in-a-matrix/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Lucky+Numbers+in+a+Matrix",
    "explanation": "Row minimums that are also column maximums.",
    "askedAt": [
      "Oracle",
      "Cisco"
    ]
  },
  {
    "id": 3007,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Squares of a Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/squares-of-a-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FPCZsG_AkUg",
    "explanation": "The biggest square is always at one of the two ends.",
    "askedAt": [
      "Accenture",
      "Infosys"
    ]
  },
  {
    "id": 1228,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Summary Ranges",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/summary-ranges/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Summary+Ranges",
    "explanation": "A range ends exactly where the next number is not current + 1."
  },
  {
    "id": 1118,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Pascal's Triangle",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/pascals-triangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bR7mQgwQ_o8",
    "explanation": "Element at (r, c) is (r-1) C (c-1). Generate row in O(N).",
    "askedAt": [
      "Zoho",
      "Accenture",
      "Infosys"
    ]
  },
  {
    "id": 1119,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Pascal's Triangle II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/pascals-triangle-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Pascal%27s+Triangle+II",
    "explanation": "One row is enough: update it from right to left so that the old values are still there when you need them."
  },
  {
    "id": 1238,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Product of Array Except Self",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/product-of-array-except-self/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bNvIQI2wAjk",
    "explanation": "The answer at i is (product of everything on the left) * (product of everything on the right).",
    "askedAt": [
      "Oracle",
      "ServiceNow",
      "FreshWorks",
      "Zoho",
      "Visa"
    ]
  },
  {
    "id": 1073,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Set Matrix Zeroes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/set-matrix-zeroes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=N0MgLvceX7M",
    "explanation": "First only mark which rows and columns contain a 0. Change the matrix in a second pass.",
    "askedAt": [
      "Oracle",
      "Zoho",
      "Infosys"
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
    "id": 1058,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Length of Last Word",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/length-of-last-word/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KT9rltZTybQ",
    "explanation": "Start from the end. You never need to look at the other words.",
    "askedAt": [
      "Accenture"
    ]
  },
  {
    "id": 3008,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Defanging an IP Address",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/defanging-an-ip-address/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Defanging+an+IP+Address",
    "explanation": "Build a new string and write [.] whenever you meet a dot.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 3009,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Percentage of Letter in String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/percentage-of-letter-in-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Percentage+of+Letter+in+String",
    "explanation": "Count the letter, multiply by 100 first, then divide.",
    "askedAt": [
      "American Express"
    ]
  },
  {
    "id": 3010,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Maximum Number of Words Found in Sentences",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Number+of+Words+Found+in+Sentences",
    "explanation": "Words = spaces + 1; keep the largest.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 1345,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Reverse Vowels of a String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-vowels-of-a-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reverse+Vowels+of+a+String",
    "explanation": "The same as reversing a string, but each index jumps over letters that are not vowels.",
    "askedAt": [
      "Oracle",
      "Deloitte"
    ]
  },
  {
    "id": 3011,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Reverse String II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-string-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reverse+String+II",
    "explanation": "Jump 2k at a time and reverse only the first k of each block.",
    "askedAt": [
      "Infosys"
    ]
  },
  {
    "id": 1171,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Excel Sheet Column Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/excel-sheet-column-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Excel+Sheet+Column+Number",
    "explanation": "Read it like a normal number, but in base 26 with letters worth 1 to 26.",
    "askedAt": [
      "Zoho"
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
    "id": 1028,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Find the Index of the First Occurrence in a String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JoF0Z7nVSrA",
    "explanation": "Try every starting place and compare letter by letter. KMP makes this faster, but learn this version first.",
    "askedAt": [
      "Qualcomm",
      "Zoho",
      "Deloitte",
      "Infosys"
    ]
  },
  {
    "id": 3012,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Sort the People",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/sort-the-people/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sort+the+People",
    "explanation": "Keep each name attached to its height while sorting.",
    "askedAt": [
      "Infosys"
    ]
  },
  {
    "id": 3013,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Buddy Strings",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/buddy-strings/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Buddy+Strings",
    "explanation": "Exactly two mismatches that cross-match, or equal strings with a repeated letter.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 3014,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Minimum Changes To Make Alternating Binary String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Changes+To+Make+Alternating+Binary+String",
    "explanation": "Compare with 0101...; the other pattern needs n minus that many changes.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3015,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Check if Binary String Has at Most One Segment of Ones",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Check+if+Binary+String+Has+at+Most+One+Segment+of+Ones",
    "explanation": "Once the ones stop, they must never start again.",
    "askedAt": [
      "Cisco"
    ]
  },
  {
    "id": 3016,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Count Vowel Substrings of a String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/count-vowel-substrings-of-a-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+Vowel+Substrings+of+a+String",
    "explanation": "Start at every index, stop at a consonant, count when all five vowels are present.",
    "askedAt": [
      "Oracle",
      "Wells Fargo"
    ]
  },
  {
    "id": 1067,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Add Binary",
    "difficulty": "Medium",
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
    "id": 1008,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "String to Integer (atoi)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/string-to-integer-atoi/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+String+to+Integer+%28atoi%29",
    "explanation": "Do the steps strictly in order: spaces, sign, digits, and stop at the first other character.",
    "askedAt": [
      "Qualcomm"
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
    "id": 1043,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Multiply Strings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/multiply-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1vZswirL8Y8",
    "explanation": "Do it as on paper: digit i times digit j lands in places i + j and i + j + 1.",
    "askedAt": [
      "Oracle",
      "Zoho"
    ]
  },
  {
    "id": 1009,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Palindrome Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Reverse only half of the digits, so nothing can overflow.",
    "askedAt": [
      "Oracle",
      "SAP",
      "IBM",
      "Qualcomm",
      "Zoho"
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
    "id": 3017,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Final Value of Variable After Performing Operations",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/final-value-of-variable-after-performing-operations/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Final+Value+of+Variable+After+Performing+Operations",
    "explanation": "The middle character alone tells you plus or minus.",
    "askedAt": [
      "Accenture"
    ]
  },
  {
    "id": 3018,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Alternating Digit Sum",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/alternating-digit-sum/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Alternating+Digit+Sum",
    "explanation": "The leftmost digit is positive and the signs flip after that.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 3019,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Average Value of Even Numbers Divisible by Three",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Average+Value+of+Even+Numbers+Divisible+by+Three",
    "explanation": "Even and divisible by 3 just means divisible by 6.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3020,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Find N Unique Integers Sum up to Zero",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+N+Unique+Integers+Sum+up+to+Zero",
    "explanation": "Use pairs like 1 and -1, and add 0 when n is odd.",
    "askedAt": [
      "American Express"
    ]
  },
  {
    "id": 3021,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Count Tested Devices After Test Operations",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/count-tested-devices-after-test-operations/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+Tested+Devices+After+Test+Operations",
    "explanation": "You do not need to change the array: compare each battery with the count so far.",
    "askedAt": [
      "Accenture"
    ]
  },
  {
    "id": 3022,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Distribute Elements Into Two Arrays I",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/distribute-elements-into-two-arrays-i/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Distribute+Elements+Into+Two+Arrays+I",
    "explanation": "Follow the rule: compare the last elements of both arrays.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 3023,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Find the Array Concatenation Value",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-array-concatenation-value/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+the+Array+Concatenation+Value",
    "explanation": "Join the first and last numbers as text, move inwards, and add the middle one.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 3024,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Calculate Amount Paid in Taxes",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/calculate-amount-paid-in-taxes/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Calculate+Amount+Paid+in+Taxes",
    "explanation": "Tax only the part of the income that falls inside each bracket.",
    "askedAt": [
      "Oracle"
    ]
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
    "id": 1007,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Reverse Integer",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-integer/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Take digits from the end with % 10 and check the limit before each multiplication by 10.",
    "askedAt": [
      "Oracle",
      "Accenture",
      "Infosys"
    ]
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
    "id": 1038,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Count and Say",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-and-say/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+and+Say",
    "explanation": "Build each term from the previous one by reading its groups of equal digits.",
    "askedAt": [
      "Zoho"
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
    "id": 1068,
    "step": "Logical Thinking Problems",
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
    "id": 1001,
    "step": "Arrays & Hashing",
    "subtopic": "Hash Map Complementary Lookup",
    "title": "Two Sum",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UXDSeD9mN-k",
    "explanation": "For each number, ask whether target - number was already seen. A hash map answers that in one step."
  },
  {
    "id": 1013,
    "step": "Arrays & Hashing",
    "subtopic": "Hash Map Complementary Lookup",
    "title": "Roman to Integer",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/roman-to-integer/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3jdxYj3DD98",
    "explanation": "Add each symbol, but subtract it when a bigger symbol comes right after it."
  },
  {
    "id": 1170,
    "step": "Arrays & Hashing",
    "subtopic": "Hash Map Complementary Lookup",
    "title": "Two Sum III - Data structure design",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum-iii-data-structure-design/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Two+Sum+III+-+Data+structure+design",
    "explanation": "Keep a count of each number; for a query, look for target - x, and need count 2 when both halves are equal."
  },
  {
    "id": 1359,
    "step": "Arrays & Hashing",
    "subtopic": "Hash Map Complementary Lookup",
    "title": "Logger Rate Limiter",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/logger-rate-limiter/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Logger+Rate+Limiter",
    "explanation": "Store the last printed time of each message and print only if at least 10 seconds have passed."
  },
  {
    "id": 1014,
    "step": "Arrays & Hashing",
    "subtopic": "Frequency Counting & Anagrams",
    "title": "Longest Common Prefix",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/longest-common-prefix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0sWShKIJoo4",
    "explanation": "The answer is a prefix of the first word, so cut it down until every other word starts with it."
  },
  {
    "id": 1205,
    "step": "Arrays & Hashing",
    "subtopic": "Frequency Counting & Anagrams",
    "title": "Isomorphic Strings",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/isomorphic-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7yF-U1hLEqQ",
    "explanation": "Two strings match when equal letters sit at the same positions, so compare where each letter was last seen."
  },
  {
    "id": 1242,
    "step": "Arrays & Hashing",
    "subtopic": "Frequency Counting & Anagrams",
    "title": "Valid Anagram",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-anagram/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9UtInBqnCgA",
    "explanation": "Anagrams have equal letter counts, so count up with one word and down with the other."
  },
  {
    "id": 1266,
    "step": "Arrays & Hashing",
    "subtopic": "Frequency Counting & Anagrams",
    "title": "Palindrome Permutation",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-permutation/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Palindrome+Permutation",
    "explanation": "At most one letter may have an odd count."
  },
  {
    "id": 1049,
    "step": "Arrays & Hashing",
    "subtopic": "Frequency Counting & Anagrams",
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/group-anagrams/",
    "youtubeUrl": "https://www.youtube.com/watch?v=vzdNOK2oB2E",
    "explanation": "Sorting the letters gives the same key for every anagram, so use it as the map key."
  },
  {
    "id": 1249,
    "step": "Arrays & Hashing",
    "subtopic": "Frequency Counting & Anagrams",
    "title": "Group Shifted Strings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/group-shifted-strings/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Group+Shifted+Strings",
    "explanation": "Strings in one group have the same gaps between neighbouring letters (mod 26), so use those gaps as the map key."
  },
  {
    "id": 1288,
    "step": "Arrays & Hashing",
    "subtopic": "Frequency Counting & Anagrams",
    "title": "Unique Word Abbreviation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-word-abbreviation/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Unique+Word+Abbreviation",
    "explanation": "Map each abbreviation to its word; it is unique only if no different word shares it."
  },
  {
    "id": 1163,
    "step": "Arrays & Hashing",
    "subtopic": "Prefix & Suffix Accumulation",
    "title": "Missing Ranges",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/missing-ranges/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Missing+Ranges",
    "explanation": "Compare each number with the one before it; any jump bigger than 1 is a missing range."
  },
  {
    "id": 1031,
    "step": "Arrays & Hashing",
    "subtopic": "Prefix & Suffix Accumulation",
    "title": "Next Permutation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/next-permutation/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JDOXKqF60RQ",
    "explanation": "Find breakpoint arr[i] < arr[i+1], swap with next larger from right, reverse suffix."
  },
  {
    "id": 1304,
    "step": "Arrays & Hashing",
    "subtopic": "Prefix & Suffix Accumulation",
    "title": "Range Sum Query 2D - Immutable",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/range-sum-query-2d-immutable/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KE8MQuwE2yA",
    "explanation": "A 2D prefix sum answers every rectangle with four lookups: total - top - left + corner."
  },
  {
    "id": 1325,
    "step": "Arrays & Hashing",
    "subtopic": "Prefix & Suffix Accumulation",
    "title": "Maximum Size Subarray Sum Equals k",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Size+Subarray+Sum+Equals+k",
    "explanation": "Store the first index of every prefix sum, then look for current sum - k."
  },
  {
    "id": 1036,
    "step": "Arrays & Hashing",
    "subtopic": "HashSet Lookup",
    "title": "Valid Sudoku",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/valid-sudoku/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TjFXEUCMqI8",
    "explanation": "Check that no digit repeats in its row, its column, or its 3x3 box."
  },
  {
    "id": 1128,
    "step": "Arrays & Hashing",
    "subtopic": "HashSet Sequence Boundary Lookup",
    "title": "Longest Consecutive Sequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=oO5uLE7EUlM",
    "explanation": "HashSet lookup. For x where x-1 is missing, count x, x+1, x+2..."
  },
  {
    "id": 1157,
    "step": "Arrays & Hashing",
    "subtopic": "String Tokenization & Parsing",
    "title": "Read N Characters Given Read4",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/read-n-characters-given-read4/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Read+N+Characters+Given+Read4",
    "explanation": "Keep calling read4 and copy the characters until you have n or read4 returns fewer than 4."
  },
  {
    "id": 1293,
    "step": "Arrays & Hashing",
    "subtopic": "String Tokenization & Parsing",
    "title": "Flip Game",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/flip-game/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Flip+Game",
    "explanation": "Find every \"++\" and make a new string with \"--\" in that place."
  },
  {
    "id": 1271,
    "step": "Arrays & Hashing",
    "subtopic": "String Tokenization & Parsing",
    "title": "Encode and Decode Strings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/encode-and-decode-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=B1k_sxOSgv8",
    "explanation": "Write each string as its length, a separator, then the text, so any character is safe inside it."
  },
  {
    "id": 1065,
    "step": "Arrays & Hashing",
    "subtopic": "String Tokenization & Parsing",
    "title": "Valid Number",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/valid-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Valid+Number",
    "explanation": "Track what you have seen so far: a digit, a dot and an e. Check each new character against those flags."
  },
  {
    "id": 1158,
    "step": "Arrays & Hashing",
    "subtopic": "String Tokenization & Parsing",
    "title": "Read N Characters Given Read4 II - Call multiple times",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Read+N+Characters+Given+Read4+II+-+Call+multiple+times",
    "explanation": "The same as Read4, but keep the unused characters in a buffer for the next call."
  },
  {
    "id": 1273,
    "step": "Arrays & Hashing",
    "subtopic": "String Tokenization & Parsing",
    "title": "Integer to English Words",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/integer-to-english-words/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Integer+to+English+Words",
    "explanation": "Every group of three digits is read the same way; only the word after it (Thousand, Million, Billion) changes."
  },
  {
    "id": 1164,
    "step": "Arrays & Hashing",
    "subtopic": "Bucket Sort & Frequency Mapping",
    "title": "Maximum Gap",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-gap/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Gap",
    "explanation": "Put numbers in buckets of size (max - min) / (n - 1); the biggest gap is always between buckets, never inside one."
  },
  {
    "id": 1041,
    "step": "Arrays & Hashing",
    "subtopic": "Cyclic Sort & Index Mapping",
    "title": "First Missing Positive",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/first-missing-positive/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8g78yfzMlao",
    "explanation": "Place each value v at index v - 1 by swapping; the first index that does not match gives the answer."
  },
  {
    "id": 1219,
    "step": "Sliding Window",
    "subtopic": "Fixed Size Window Accumulation",
    "title": "Contains Duplicate II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/contains-duplicate-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ypn0aZ0nrL4",
    "explanation": "Keep a set of the last k numbers only; a repeat inside that window is the answer."
  },
  {
    "id": 1346,
    "step": "Sliding Window",
    "subtopic": "Fixed Size Window Accumulation",
    "title": "Moving Average from Data Stream",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/moving-average-from-data-stream/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Moving+Average+from+Data+Stream",
    "explanation": "Keep the last few numbers in a queue with their running sum; drop the oldest when the window is full."
  },
  {
    "id": 1187,
    "step": "Sliding Window",
    "subtopic": "Fixed Size Window Accumulation",
    "title": "Repeated DNA Sequences",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/repeated-dna-sequences/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FzTYfsmtOso",
    "explanation": "Slide a window of 10 letters and report every piece you see a second time."
  },
  {
    "id": 1030,
    "step": "Sliding Window",
    "subtopic": "Fixed Size Window Accumulation",
    "title": "Substring with Concatenation of All Words",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/substring-with-concatenation-of-all-words/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Substring+with+Concatenation+of+All+Words",
    "explanation": "All words have the same length, so slide a window word by word and compare the word counts."
  },
  {
    "id": 1220,
    "step": "Sliding Window",
    "subtopic": "Fixed Size Window Accumulation",
    "title": "Contains Duplicate III",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/contains-duplicate-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Contains+Duplicate+III",
    "explanation": "Use buckets of width t + 1: two close numbers fall in the same bucket or in neighbouring ones. Keep only the last k."
  },
  {
    "id": 1121,
    "step": "Sliding Window",
    "subtopic": "Variable Size Window (HashSet / Map)",
    "title": "Best Time to Buy and Sell Stock",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "youtubeUrl": "https://www.youtube.com/watch?v=excAOvwF_Wk",
    "explanation": "The best sale on any day uses the cheapest price before it, so remember that minimum while scanning."
  },
  {
    "id": 1003,
    "step": "Sliding Window",
    "subtopic": "Variable Size Window (HashSet / Map)",
    "title": "Longest Substring Without Repeating Characters",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-zSxTJkcdAo",
    "explanation": "Sliding window with map last_seen_index."
  },
  {
    "id": 1159,
    "step": "Sliding Window",
    "subtopic": "Variable Size Window (HashSet / Map)",
    "title": "Longest Substring with At Most Two Distinct Characters",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Longest+Substring+with+At+Most+Two+Distinct+Characters",
    "explanation": "Grow the window and shrink it from the left while the map holds more than two letters."
  },
  {
    "id": 1209,
    "step": "Sliding Window",
    "subtopic": "Variable Size Window (HashSet / Map)",
    "title": "Minimum Size Subarray Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-size-subarray-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=aYqYMIqZx5s",
    "explanation": "Grow the window until the sum reaches the target, then shrink from the left while it still does."
  },
  {
    "id": 1340,
    "step": "Sliding Window",
    "subtopic": "Variable Size Window (HashSet / Map)",
    "title": "Longest Substring with At Most K Distinct Characters",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/",
    "youtubeUrl": "https://www.youtube.com/watch?v=teM9ZsVRQyc",
    "explanation": "Shrink from the left when the map holds more than k letters."
  },
  {
    "id": 1076,
    "step": "Sliding Window",
    "subtopic": "Variable Size Window (HashSet / Map)",
    "title": "Minimum Window Substring",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-window-substring/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WJaij9ffOIY",
    "explanation": "Expand right, shrink left."
  },
  {
    "id": 1239,
    "step": "Sliding Window",
    "subtopic": "Monotonic Deque Window Maximum",
    "title": "Sliding Window Maximum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/sliding-window-maximum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NwBvene4Imo",
    "explanation": "A deque of indices with decreasing values; the front is the maximum."
  },
  {
    "id": 1020,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Valid Parentheses",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xwjS0iZhw4I",
    "explanation": "Stack pop and match brackets."
  },
  {
    "id": 1225,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Implement Stack using Queues",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/implement-stack-using-queues/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "After each push, rotate the queue so the new element comes to the front."
  },
  {
    "id": 1232,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Implement Queue using Stacks",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "Refill the output stack from the input stack only when it is empty."
  },
  {
    "id": 1071,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Simplify Path",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/simplify-path/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qYlHrAKJfyA",
    "explanation": "Split on \"/\", push folder names on a stack, and pop when you see \"..\"."
  },
  {
    "id": 1341,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Flatten Nested List Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flatten-nested-list-iterator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Flatten+Nested+List+Iterator",
    "explanation": "Keep a stack of items; when the top is a list, replace it with its contents in reverse order."
  },
  {
    "id": 1353,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Design Snake Game",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-snake-game/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Snake+Game",
    "explanation": "A deque holds the snake's body and a set checks collisions; remove the tail before testing the new head."
  },
  {
    "id": 1032,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Longest Valid Parentheses",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/longest-valid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Longest+Valid+Parentheses",
    "explanation": "Push indices on a stack; after each match, the length is the current index minus the index on top."
  },
  {
    "id": 1224,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Matching Brackets & Expressions",
    "title": "Basic Calculator",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/basic-calculator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Basic+Calculator",
    "explanation": "At \"(\" push the result so far and the sign; at \")\" combine the inner result with them."
  },
  {
    "id": 1155,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Auxiliary Min State Tracking",
    "title": "Min Stack",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/min-stack/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NdDIaH91P0g",
    "explanation": "Store the minimum so far together with every element."
  },
  {
    "id": 1150,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Evaluate Postfix / Expression Parsing",
    "title": "Evaluate Reverse Polish Notation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    "youtubeUrl": "https://www.youtube.com/watch?v=iu0082c4HDE",
    "explanation": "Push numbers; at an operator pop two, calculate in the right order, and push the result."
  },
  {
    "id": 1227,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Evaluate Postfix / Expression Parsing",
    "title": "Basic Calculator II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/basic-calculator-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Basic+Calculator+II",
    "explanation": "Push each signed number; do * and / at once with the top of the stack, then add everything up."
  },
  {
    "id": 1255,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Monotonic Decreasing Stack (Next Warmer)",
    "title": "Verify Preorder Sequence in Binary Search Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Verify+Preorder+Sequence+in+Binary+Search+Tree",
    "explanation": "Values going down are a left path; when one goes up, pop the smaller ones, and nothing later may be below the last popped value."
  },
  {
    "id": 1316,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Monotonic Decreasing Stack (Next Warmer)",
    "title": "Remove Duplicate Letters",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicate-letters/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+Duplicate+Letters",
    "explanation": "Pop a bigger letter from the stack if it appears again later; skip letters that are already in the stack."
  },
  {
    "id": 1321,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Monotonic Decreasing Stack (Next Warmer)",
    "title": "Create Maximum Number",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/create-maximum-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Create+Maximum+Number",
    "explanation": "Take the best i digits from one array and k - i from the other with a monotonic stack, then merge greedily."
  },
  {
    "id": 1084,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Monotonic Increasing Stack (Histogram Area)",
    "title": "Largest Rectangle in Histogram",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Bzat9vgD0fs",
    "explanation": "Monotonic stack for NSE and PSE."
  },
  {
    "id": 1085,
    "step": "Stack & Monotonic Stack",
    "subtopic": "Monotonic Increasing Stack (Histogram Area)",
    "title": "Maximal Rectangle",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/maximal-rectangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tOylVCugy9k",
    "explanation": "Turn every row into a histogram and solve the largest rectangle in it."
  },
  {
    "id": 1083,
    "step": "Linked List",
    "subtopic": "Fixed Separation (Nth Node from End)",
    "title": "Remove Duplicates from Sorted List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=p10f-VpO4nE",
    "explanation": "The list is sorted, so while the next node has the same value, skip it."
  },
  {
    "id": 1160,
    "step": "Linked List",
    "subtopic": "Fixed Separation (Nth Node from End)",
    "title": "Intersection of Two Linked Lists",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0DYoPz2Tpt4",
    "explanation": "Two pointers switching heads upon null."
  },
  {
    "id": 1203,
    "step": "Linked List",
    "subtopic": "Fixed Separation (Nth Node from End)",
    "title": "Remove Linked List Elements",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-linked-list-elements/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JI71sxtHTng",
    "explanation": "Put a dummy node before the head, so removing the first node is not a special case."
  },
  {
    "id": 1019,
    "step": "Linked List",
    "subtopic": "Fixed Separation (Nth Node from End)",
    "title": "Remove Nth Node From End of List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3kMKYQ2wNIU",
    "explanation": "Fast pointer N steps ahead."
  },
  {
    "id": 1082,
    "step": "Linked List",
    "subtopic": "Fixed Separation (Nth Node from End)",
    "title": "Remove Duplicates from Sorted List II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+Duplicates+from+Sorted+List+II",
    "explanation": "With a dummy node, remember the last node that is surely unique and skip each whole group of repeats."
  },
  {
    "id": 1237,
    "step": "Linked List",
    "subtopic": "Fixed Separation (Nth Node from End)",
    "title": "Delete Node in a Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=VaECK03Dz-g",
    "explanation": "Copy the next node's value into this node, then skip the next node."
  },
  {
    "id": 1328,
    "step": "Linked List",
    "subtopic": "Fixed Separation (Nth Node from End)",
    "title": "Odd Even Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/odd-even-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qf6qp7GzD5Q",
    "explanation": "Separate odd and even pointer chains."
  },
  {
    "id": 1141,
    "step": "Linked List",
    "subtopic": "Fast & Slow (Cycle Detection)",
    "title": "Linked List Cycle",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wiOo4DC5GGA",
    "explanation": "Floyd's Tortoise & Hare algorithm."
  },
  {
    "id": 1234,
    "step": "Linked List",
    "subtopic": "Fast & Slow (Cycle Detection)",
    "title": "Palindrome Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lRY_G-u_8jk",
    "explanation": "Find the middle, reverse the second half, then compare both halves."
  },
  {
    "id": 1142,
    "step": "Linked List",
    "subtopic": "Fast & Slow (Cycle Detection)",
    "title": "Linked List Cycle II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2Kd0KKmmHFc",
    "explanation": "Reset slow to head upon collision, move 1 step each."
  },
  {
    "id": 1143,
    "step": "Linked List",
    "subtopic": "Fast & Slow (Cycle Detection)",
    "title": "Reorder List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reorder-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=S5bfdUTrKLM",
    "explanation": "Find the middle, reverse the second half, then join the two halves one node at a time."
  },
  {
    "id": 1287,
    "step": "Linked List",
    "subtopic": "Fast & Slow (Cycle Detection)",
    "title": "Find the Duplicate Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-duplicate-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wjYnzkAhcNk",
    "explanation": "Treat values as next pointers; the start of the cycle is the repeated number."
  },
  {
    "id": 1021,
    "step": "Linked List",
    "subtopic": "Two Pointer Sorted Merge",
    "title": "Merge Two Sorted Lists",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Xb4slcp1U38",
    "explanation": "Use a dummy node and always attach the smaller of the two heads."
  },
  {
    "id": 1086,
    "step": "Linked List",
    "subtopic": "Two Pointer Sorted Merge",
    "title": "Partition List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/partition-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KT1iUciJr4g",
    "explanation": "Build two lists, one for smaller nodes and one for the rest, then join them."
  },
  {
    "id": 1147,
    "step": "Linked List",
    "subtopic": "Two Pointer Sorted Merge",
    "title": "Insertion Sort List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/insertion-sort-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Kk6mXAzqX3Y",
    "explanation": "Take nodes one by one and insert each into its place in a new sorted list."
  },
  {
    "id": 1148,
    "step": "Linked List",
    "subtopic": "Two Pointer Sorted Merge",
    "title": "Sort List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8ocB7a_c-Cc",
    "explanation": "Merge sort on linked list."
  },
  {
    "id": 1251,
    "step": "Linked List",
    "subtopic": "Two Pointer Sorted Merge",
    "title": "Flatten 2D Vector",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flatten-2d-vector/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Flatten+2D+Vector",
    "explanation": "Keep a row and a column index, and skip empty rows before each read."
  },
  {
    "id": 1281,
    "step": "Linked List",
    "subtopic": "Two Pointer Sorted Merge",
    "title": "Zigzag Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/zigzag-iterator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Zigzag+Iterator",
    "explanation": "Keep the lists in a queue; take one item from the front list and put that list back if it is not empty."
  },
  {
    "id": 1284,
    "step": "Linked List",
    "subtopic": "Two Pointer Sorted Merge",
    "title": "Peeking Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/peeking-iterator/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Peeking+Iterator",
    "explanation": "Read one value ahead and store it, so peek can show it without moving."
  },
  {
    "id": 1002,
    "step": "Linked List",
    "subtopic": "Linked List Arithmetic",
    "title": "Add Two Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/add-two-numbers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LBVsXSMOIk4",
    "explanation": "Add node by node with a carry; do not forget the final carry."
  },
  {
    "id": 1146,
    "step": "Linked List",
    "subtopic": "LRU Cache Design (Doubly LL + Map)",
    "title": "LRU Cache",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lru-cache/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7ABFKPK2hD4",
    "explanation": "Hash map plus doubly linked list; move a key to the front on every use."
  },
  {
    "id": 1206,
    "step": "Linked List",
    "subtopic": "Pointer Inversion (Iterative / Recursive Reversal)",
    "title": "Reverse Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=D2vI2DNJGd8",
    "explanation": "Pointers prev = null, curr = head. Reverse pointers."
  },
  {
    "id": 1024,
    "step": "Linked List",
    "subtopic": "Pointer Inversion (Iterative / Recursive Reversal)",
    "title": "Swap Nodes in Pairs",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/swap-nodes-in-pairs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=o811TZLAWOo",
    "explanation": "For every pair, relink the previous node to the second one, and the first one to the rest."
  },
  {
    "id": 1061,
    "step": "Linked List",
    "subtopic": "Pointer Inversion (Iterative / Recursive Reversal)",
    "title": "Rotate List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=uT7YI7XbTY8",
    "explanation": "Make ring, cut at len - k % len."
  },
  {
    "id": 1092,
    "step": "Linked List",
    "subtopic": "Pointer Inversion (Iterative / Recursive Reversal)",
    "title": "Reverse Linked List II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RF_M9tX4Eag",
    "explanation": "Walk to the node before the part, then move each next node to the front of that part."
  },
  {
    "id": 1138,
    "step": "Linked List",
    "subtopic": "Pointer Inversion (Iterative / Recursive Reversal)",
    "title": "Copy List with Random Pointer",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q570bKdrnlw",
    "explanation": "Inline nodes -> assign random -> separate."
  },
  {
    "id": 1025,
    "step": "Linked List",
    "subtopic": "Pointer Inversion (Iterative / Recursive Reversal)",
    "title": "Reverse Nodes in k-Group",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lIar1skcQYI",
    "explanation": "Reverse k nodes recursively if available."
  },
  {
    "id": 1101,
    "step": "Trees & Binary Trees",
    "subtopic": "Subtree Child Swap & Transformation",
    "title": "Symmetric Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/symmetric-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nKggNAiEpBE",
    "explanation": "Compare left's left with right's right, and left's right with right's left."
  },
  {
    "id": 1226,
    "step": "Trees & Binary Trees",
    "subtopic": "Subtree Child Swap & Transformation",
    "title": "Invert Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/invert-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OnSn2XEQ4MY",
    "explanation": "Swap the left and right child of every node."
  },
  {
    "id": 1156,
    "step": "Trees & Binary Trees",
    "subtopic": "Subtree Child Swap & Transformation",
    "title": "Binary Tree Upside Down",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-upside-down/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Binary+Tree+Upside+Down",
    "explanation": "Go down the left side; each left child becomes the parent, with the old right child on its left and the old parent on its right."
  },
  {
    "id": 1104,
    "step": "Trees & Binary Trees",
    "subtopic": "Tree Height & Depth Calculation",
    "title": "Maximum Depth of Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eD3tmO66aBA",
    "explanation": "1 + max(leftDepth, rightDepth)."
  },
  {
    "id": 1110,
    "step": "Trees & Binary Trees",
    "subtopic": "Tree Height & Depth Calculation",
    "title": "Balanced Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/balanced-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Yt50Jfbd8Po",
    "explanation": "Return the height, or -1 as soon as a subtree is unbalanced."
  },
  {
    "id": 1111,
    "step": "Trees & Binary Trees",
    "subtopic": "Tree Height & Depth Calculation",
    "title": "Minimum Depth of Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Depth+of+Binary+Tree",
    "explanation": "With BFS the first leaf you reach gives the answer. A node with one child is not a leaf."
  },
  {
    "id": 1222,
    "step": "Trees & Binary Trees",
    "subtopic": "Tree Height & Depth Calculation",
    "title": "Count Complete Tree Nodes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-complete-tree-nodes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=u-yWemKGWO0",
    "explanation": "If left height equals right height, the size is 2^h - 1; otherwise recurse."
  },
  {
    "id": 1124,
    "step": "Trees & Binary Trees",
    "subtopic": "Tree Height & Depth Calculation",
    "title": "Binary Tree Maximum Path Sum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WszrfSwMz58",
    "explanation": "Ignore negative branches; the best path bends at some node."
  },
  {
    "id": 1094,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Binary Tree Inorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lxTGsVXjwvM",
    "explanation": "Left -> Root -> Right."
  },
  {
    "id": 1100,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Same Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/same-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BhuvF_-PWS0",
    "explanation": "Compare both roots, then both left sides, then both right sides."
  },
  {
    "id": 1112,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Path Sum",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LSKQyOz_P8I",
    "explanation": "Subtract each node's value on the way down and check for 0 at a leaf."
  },
  {
    "id": 1144,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Binary Tree Preorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RlUu72JrOCQ",
    "explanation": "Root -> Left -> Right."
  },
  {
    "id": 1145,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Binary Tree Postorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2YBhNLodD8Q",
    "explanation": "Left -> Right -> Root."
  },
  {
    "id": 1257,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Binary Tree Paths",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-paths/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Binary+Tree+Paths",
    "explanation": "DFS with the path so far; save it when you reach a leaf."
  },
  {
    "id": 1105,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=aZNaLrVebKQ",
    "explanation": "The first preorder value is the root; its inorder position splits the tree."
  },
  {
    "id": 1106,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Construct Binary Tree from Inorder and Postorder Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LgLRTaEMRVc",
    "explanation": "The last postorder value is the root; build the two sides from the split."
  },
  {
    "id": 1113,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Path Sum II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/path-sum-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Path+Sum+II",
    "explanation": "DFS with a path list; add on the way in, remove on the way out, and save at matching leaves."
  },
  {
    "id": 1114,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Flatten Binary Tree to Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=sWf7k1x9XR4",
    "explanation": "Process right, left, root, and always point right to the previous node."
  },
  {
    "id": 1129,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Sum Root to Leaf Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sum-root-to-leaf-numbers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Jk16lZGFWxE",
    "explanation": "On the way down the number becomes number * 10 + node value; add it up at the leaves."
  },
  {
    "id": 1250,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Count Univalue Subtrees",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-univalue-subtrees/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+Univalue+Subtrees",
    "explanation": "A subtree counts if both children are uniform and have the same value as the node."
  },
  {
    "id": 1298,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Binary Tree Longest Consecutive Sequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Binary+Tree+Longest+Consecutive+Sequence",
    "explanation": "Pass down the current length; it grows by 1 when the child is parent + 1, otherwise it restarts at 1."
  },
  {
    "id": 1331,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Verify Preorder Serialization of a Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Verify+Preorder+Serialization+of+a+Binary+Tree",
    "explanation": "Start with one free slot; every node uses one and a real node adds two. Slots must never run out and must end at 0."
  },
  {
    "id": 1297,
    "step": "Trees & Binary Trees",
    "subtopic": "DFS Traversal (Inorder, Preorder, Postorder)",
    "title": "Serialize and Deserialize Binary Tree",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-YbXySKJsX8",
    "explanation": "Write level order with a marker for null and read it back with a queue."
  },
  {
    "id": 1108,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Convert Sorted Array to Binary Search Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0K0uCMYq5ng",
    "explanation": "Make the middle element the root, then build the left and right halves in the same way."
  },
  {
    "id": 1270,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Closest Binary Search Tree Value",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/closest-binary-search-tree-value/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Closest+Binary+Search+Tree+Value",
    "explanation": "Walk down like a search and remember the closest value you pass."
  },
  {
    "id": 1095,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Unique Binary Search Trees II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-binary-search-trees-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=m907FlQa2Yc",
    "explanation": "Try every number as the root and combine every left tree with every right tree."
  },
  {
    "id": 1098,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Validate Binary Search Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/validate-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=f-sj7I5oXEI",
    "explanation": "Validate range [minVal, maxVal]."
  },
  {
    "id": 1099,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Recover Binary Search Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/recover-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZWGW7FminDM",
    "explanation": "In inorder order, find the places where the sequence drops."
  },
  {
    "id": 1109,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Convert Sorted List to Binary Search Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Convert+Sorted+List+to+Binary+Search+Tree",
    "explanation": "Find the middle with slow and fast pointers, or build it inorder while moving along the list."
  },
  {
    "id": 1173,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Binary Search Tree Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "youtubeUrl": "https://www.youtube.com/watch?v=D2jMcmxU4bs",
    "explanation": "A stack that always holds the path to the next smallest node."
  },
  {
    "id": 1230,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Kth Smallest Element in a BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9TJYWh0adfk",
    "explanation": "Inorder traversal is sorted; stop at the kth node."
  },
  {
    "id": 1285,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Inorder Successor in BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/inorder-successor-in-bst/",
    "youtubeUrl": "https://www.youtube.com/watch?v=SXKAD2svfmI",
    "explanation": "Go down from the root; each time you turn left, that node is the best candidate so far."
  },
  {
    "id": 1333,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Largest BST Subtree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/largest-bst-subtree/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Largest+BST+Subtree",
    "explanation": "Return size, min and max from each subtree; the node is a BST only if both sides are and the values fit."
  },
  {
    "id": 1272,
    "step": "Trees & Binary Trees",
    "subtopic": "BST Property Validation & Range Search",
    "title": "Closest Binary Search Tree Value II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/closest-binary-search-tree-value-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Closest+Binary+Search+Tree+Value+II",
    "explanation": "Inorder gives sorted values; keep a window of k and stop when the next value is farther than the first."
  },
  {
    "id": 1102,
    "step": "Trees & Binary Trees",
    "subtopic": "BFS Level Order Traversal (Queue)",
    "title": "Binary Tree Level Order Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=EoAsWbO7sqg",
    "explanation": "BFS using Queue."
  },
  {
    "id": 1103,
    "step": "Trees & Binary Trees",
    "subtopic": "BFS Level Order Traversal (Queue)",
    "title": "Binary Tree Zigzag Level Order Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3OXWEdlIGl4",
    "explanation": "Normal level order, but fill every other level from the opposite side."
  },
  {
    "id": 1107,
    "step": "Trees & Binary Trees",
    "subtopic": "BFS Level Order Traversal (Queue)",
    "title": "Binary Tree Level Order Traversal II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Binary+Tree+Level+Order+Traversal+II",
    "explanation": "Normal level order, then reverse the list of levels."
  },
  {
    "id": 1116,
    "step": "Trees & Binary Trees",
    "subtopic": "BFS Level Order Traversal (Queue)",
    "title": "Populating Next Right Pointers in Each Node",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
    "youtubeUrl": "https://www.youtube.com/watch?v=U4hFQCa1Cq0",
    "explanation": "Use the next links you already made on the current level to connect the level below."
  },
  {
    "id": 1117,
    "step": "Trees & Binary Trees",
    "subtopic": "BFS Level Order Traversal (Queue)",
    "title": "Populating Next Right Pointers in Each Node II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Populating+Next+Right+Pointers+in+Each+Node+II",
    "explanation": "Walk each level through its next links and build the next level behind a dummy node."
  },
  {
    "id": 1199,
    "step": "Trees & Binary Trees",
    "subtopic": "BFS Level Order Traversal (Queue)",
    "title": "Binary Tree Right Side View",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KV4mRzTjlAk",
    "explanation": "Visit the right child first and take the first node at each new depth."
  },
  {
    "id": 1314,
    "step": "Trees & Binary Trees",
    "subtopic": "BFS Level Order Traversal (Queue)",
    "title": "Binary Tree Vertical Order Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-vertical-order-traversal/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Binary+Tree+Vertical+Order+Traversal",
    "explanation": "BFS with a column number: left is column - 1 and right is column + 1."
  },
  {
    "id": 1235,
    "step": "Trees & Binary Trees",
    "subtopic": "Lowest Common Ancestor (LCA)",
    "title": "Lowest Common Ancestor of a Binary Search Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cX_kPV_foZc",
    "explanation": "The first node whose value lies between p and q."
  },
  {
    "id": 1236,
    "step": "Trees & Binary Trees",
    "subtopic": "Lowest Common Ancestor (LCA)",
    "title": "Lowest Common Ancestor of a Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_-QHfMDde90",
    "explanation": "Recursive left and right search."
  },
  {
    "id": 1215,
    "step": "Heap / Priority Queue",
    "subtopic": "Min Heap / Max Heap Selection (Kth Top)",
    "title": "Kth Largest Element in an Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XEmy13g1Qxc",
    "explanation": "Min-heap of size K."
  },
  {
    "id": 1347,
    "step": "Heap / Priority Queue",
    "subtopic": "Min Heap / Max Heap Selection (Kth Top)",
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/top-k-frequent-elements/",
    "youtubeUrl": "https://www.youtube.com/watch?v=YPTqKIgVk-k",
    "explanation": "Count first, then keep the k most frequent in a heap or in buckets."
  },
  {
    "id": 1355,
    "step": "Heap / Priority Queue",
    "subtopic": "Min Heap / Max Heap Selection (Kth Top)",
    "title": "Design Twitter",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-twitter/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pNichitDD2E",
    "explanation": "Merge the latest tweets of all followed users with a heap ordered by time."
  },
  {
    "id": 1023,
    "step": "Heap / Priority Queue",
    "subtopic": "Min Heap / Max Heap Selection (Kth Top)",
    "title": "Merge k Sorted Lists",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q5a5OiGbT6Q",
    "explanation": "Heap of the k heads; pop the smallest and push its next node."
  },
  {
    "id": 1218,
    "step": "Heap / Priority Queue",
    "subtopic": "Min Heap / Max Heap Selection (Kth Top)",
    "title": "The Skyline Problem",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/the-skyline-problem/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+The+Skyline+Problem",
    "explanation": "Sweep over the edges from left to right with a multiset of heights; record a point when the maximum changes."
  },
  {
    "id": 1358,
    "step": "Heap / Priority Queue",
    "subtopic": "Min Heap / Max Heap Selection (Kth Top)",
    "title": "Rearrange String k Distance Apart",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/rearrange-string-k-distance-apart/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Rearrange+String+k+Distance+Apart",
    "explanation": "Always use the most frequent letter that is available, and hold it back for the next k - 1 places."
  },
  {
    "id": 1295,
    "step": "Heap / Priority Queue",
    "subtopic": "Two Heaps Pattern (Continuous Median)",
    "title": "Find Median from Data Stream",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/find-median-from-data-stream/",
    "youtubeUrl": "https://www.youtube.com/watch?v=itmhHWaHupI",
    "explanation": "Max-heap left + Min-heap right."
  },
  {
    "id": 1079,
    "step": "Recursion & Backtracking",
    "subtopic": "Grid DFS Backtracking (Word Search)",
    "title": "Word Search",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-search/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pfiQ_PS1g8E",
    "explanation": "DFS grid search with visited markers."
  },
  {
    "id": 1351,
    "step": "Recursion & Backtracking",
    "subtopic": "Grid DFS Backtracking (Word Search)",
    "title": "Android Unlock Patterns",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/android-unlock-patterns/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Android+Unlock+Patterns",
    "explanation": "DFS over the keys; a jump over a middle key is allowed only if that key is already used. Use symmetry to save work."
  },
  {
    "id": 1078,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsets & Power Set Backtracking",
    "title": "Subsets",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subsets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LqKaUv1G3_I",
    "explanation": "Pick/Not Pick recursive pattern."
  },
  {
    "id": 1090,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsets & Power Set Backtracking",
    "title": "Subsets II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subsets-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RIn3gOkbhQE",
    "explanation": "Skip duplicates at same depth."
  },
  {
    "id": 1017,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Letter Combinations of a Phone Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0snEunUacZY",
    "explanation": "One recursion level per digit, one branch per letter on that key."
  },
  {
    "id": 1022,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Generate Parentheses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/generate-parentheses/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s9fokUqJ76A",
    "explanation": "Track open and close counts."
  },
  {
    "id": 1039,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Combination Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OyZFFqQtu98",
    "explanation": "Include/Exclude pattern."
  },
  {
    "id": 1040,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Combination Sum II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=G1fRTGRxXU8",
    "explanation": "Sort and skip duplicates."
  },
  {
    "id": 1077,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Combinations",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combinations/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q0s6m7AiM7o",
    "explanation": "Choose numbers in increasing order and stop at k; stop early when too few numbers are left."
  },
  {
    "id": 1093,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Restore IP Addresses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/restore-ip-addresses/",
    "youtubeUrl": "https://www.youtube.com/watch?v=61tN4YEdiTM",
    "explanation": "Place three dots; each part must be 0 to 255 with no leading zero."
  },
  {
    "id": 1131,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Palindrome Partitioning",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-partitioning/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_H8V5hJUGd0",
    "explanation": "Partition string if prefix is palindrome."
  },
  {
    "id": 1216,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Combination Sum III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Combination+Sum+III",
    "explanation": "Choose from 1 to 9 without repeats and stop at k numbers."
  },
  {
    "id": 1241,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Different Ways to Add Parentheses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/different-ways-to-add-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Different+Ways+to+Add+Parentheses",
    "explanation": "Split at every operator, solve both sides, and combine all pairs of results."
  },
  {
    "id": 1247,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Strobogrammatic Number II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/strobogrammatic-number-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Strobogrammatic+Number+II",
    "explanation": "Build from the inside out by adding pairs 00, 11, 69, 88 and 96; no 00 on the outside."
  },
  {
    "id": 1254,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Factor Combinations",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/factor-combinations/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Factor+Combinations",
    "explanation": "Try factors in increasing order so that each combination appears only once."
  },
  {
    "id": 1291,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Word Pattern II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-pattern-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Word+Pattern+II",
    "explanation": "Map each letter to a piece of the string, backtrack over the lengths, and never let two letters share a piece."
  },
  {
    "id": 1294,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Flip Game II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flip-game-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Flip+Game+II",
    "explanation": "You win if some flip leaves the other player in a losing position; remember the results you have worked out."
  },
  {
    "id": 1306,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Additive Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/additive-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Additive+Number",
    "explanation": "Choose the first two numbers; everything after them is forced, so just check it."
  },
  {
    "id": 1320,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Generalized Abbreviation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/generalized-abbreviation/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Generalized+Abbreviation",
    "explanation": "At each letter, either write it or add 1 to the number you are counting."
  },
  {
    "id": 1339,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Nested List Weight Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/nested-list-weight-sum/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Nested+List+Weight+Sum",
    "explanation": "DFS with the depth; add value * depth."
  },
  {
    "id": 1140,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Word Break II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-break-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Word+Break+II",
    "explanation": "For each index, store all sentences that can be made from the rest of the string."
  },
  {
    "id": 1248,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Strobogrammatic Number III",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/strobogrammatic-number-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Strobogrammatic+Number+III",
    "explanation": "Build the numbers for each length between the two limits and count the ones in range."
  },
  {
    "id": 1282,
    "step": "Recursion & Backtracking",
    "subtopic": "Combinations & Target Sum Search",
    "title": "Expression Add Operators",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/expression-add-operators/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Expression+Add+Operators",
    "explanation": "Track the running value and the last operand so that multiplication can undo it."
  },
  {
    "id": 1046,
    "step": "Recursion & Backtracking",
    "subtopic": "Permutations Search",
    "title": "Permutations",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/permutations/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s7AvT7cGdSo",
    "explanation": "Fill one position at a time with any unused number, then undo the choice."
  },
  {
    "id": 1047,
    "step": "Recursion & Backtracking",
    "subtopic": "Permutations Search",
    "title": "Permutations II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/permutations-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qhBVWf0YafA",
    "explanation": "Sort first; skip a number equal to the previous one if the previous one is not in use."
  },
  {
    "id": 1267,
    "step": "Recursion & Backtracking",
    "subtopic": "Permutations Search",
    "title": "Palindrome Permutation II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-permutation-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Palindrome+Permutation+II",
    "explanation": "Check that a palindrome is possible, permute half of the letters, then mirror them."
  },
  {
    "id": 1060,
    "step": "Recursion & Backtracking",
    "subtopic": "Permutations Search",
    "title": "Permutation Sequence",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/permutation-sequence/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Permutation+Sequence",
    "explanation": "Each first digit covers (n - 1)! permutations, so divide k by that to pick the digits directly."
  },
  {
    "id": 1037,
    "step": "Recursion & Backtracking",
    "subtopic": "Constraint Satisfaction (N-Queens & Sudoku)",
    "title": "Sudoku Solver",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/sudoku-solver/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FWAIf_EVUKE",
    "explanation": "Backtrack 1-9 digits in empty cells."
  },
  {
    "id": 1051,
    "step": "Recursion & Backtracking",
    "subtopic": "Constraint Satisfaction (N-Queens & Sudoku)",
    "title": "N-Queens",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/n-queens/",
    "youtubeUrl": "https://www.youtube.com/watch?v=i05Ju7AftcM",
    "explanation": "Place row by row with O(1) hash checks."
  },
  {
    "id": 1052,
    "step": "Recursion & Backtracking",
    "subtopic": "Constraint Satisfaction (N-Queens & Sudoku)",
    "title": "N-Queens II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/n-queens-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nalYyLZgvCY",
    "explanation": "Place one queen per row and mark the columns and both diagonals; count the full placements."
  },
  {
    "id": 1211,
    "step": "Tries & Prefix Trees",
    "subtopic": "Wildcard Search Trie Backtracking",
    "title": "Design Add and Search Words Data Structure",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BTf05gs_8iU",
    "explanation": "Use a trie; for \".\", try every child."
  },
  {
    "id": 1208,
    "step": "Tries & Prefix Trees",
    "subtopic": "Trie Node Insertion & Prefix Lookup",
    "title": "Implement Trie (Prefix Tree)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/implement-trie-prefix-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=dBGUmUQhjaM",
    "explanation": "TrieNode links[26] array."
  },
  {
    "id": 1336,
    "step": "Tries & Prefix Trees",
    "subtopic": "Trie Node Insertion & Prefix Lookup",
    "title": "Palindrome Pairs",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-pairs/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Palindrome+Pairs",
    "explanation": "Split each word into two parts; if one part is a palindrome, look for the reverse of the other part."
  },
  {
    "id": 1212,
    "step": "Tries & Prefix Trees",
    "subtopic": "Grid DFS + Trie Matching",
    "title": "Word Search II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-search-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=asbcE9mZz_U",
    "explanation": "Put the words in a trie and walk the grid and the trie together; remove words once they are found."
  },
  {
    "id": 1130,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Grid Connected Components (DFS / BFS)",
    "title": "Surrounded Regions",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/surrounded-regions/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BtdgAys4yMk",
    "explanation": "Save the regions that touch the border and flip the rest."
  },
  {
    "id": 1133,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Grid Connected Components (DFS / BFS)",
    "title": "Clone Graph",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/clone-graph/",
    "youtubeUrl": "https://www.youtube.com/watch?v=mQeF6bN8hMk",
    "explanation": "Keep a map from old node to new node, so that cycles do not loop forever."
  },
  {
    "id": 1200,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Grid Connected Components (DFS / BFS)",
    "title": "Number of Islands",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands/",
    "youtubeUrl": "https://www.youtube.com/watch?v=muncqlKJrH0",
    "explanation": "Grid BFS/DFS traversal."
  },
  {
    "id": 1207,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Topological Sort (Kahn's Indegree / DFS)",
    "title": "Course Schedule",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule/",
    "youtubeUrl": "https://www.youtube.com/watch?v=zQ3zgFypzX4",
    "explanation": "Possible only if the topological order contains every course."
  },
  {
    "id": 1210,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Topological Sort (Kahn's Indegree / DFS)",
    "title": "Course Schedule II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WAOfKpxYHR8",
    "explanation": "Return the topological order itself."
  },
  {
    "id": 1261,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Disjoint Set Union (Union Find)",
    "title": "Graph Valid Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/graph-valid-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bXsUuownnoQ",
    "explanation": "A tree has exactly n - 1 edges and no cycle, so union should never join two connected nodes."
  },
  {
    "id": 1307,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Disjoint Set Union (Union Find)",
    "title": "Range Sum Query - Mutable",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/range-sum-query-mutable/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Range+Sum+Query+-+Mutable",
    "explanation": "A Fenwick tree (or segment tree) makes both update and sum O(log n)."
  },
  {
    "id": 1308,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Disjoint Set Union (Union Find)",
    "title": "Range Sum Query 2D - Mutable",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/range-sum-query-2d-mutable/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Range+Sum+Query+2D+-+Mutable",
    "explanation": "Use a 2D Fenwick tree: the one-dimensional idea on rows and on columns."
  },
  {
    "id": 1323,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Disjoint Set Union (Union Find)",
    "title": "Number of Connected Components in an Undirected Graph",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8f1XPm4WOUc",
    "explanation": "Start with n groups and subtract 1 every time a union joins two different groups."
  },
  {
    "id": 1305,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Disjoint Set Union (Union Find)",
    "title": "Number of Islands II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Rn6B-Q4SNyA",
    "explanation": "Add land one at a time and union it with its neighbours."
  },
  {
    "id": 1315,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Disjoint Set Union (Union Find)",
    "title": "Count of Smaller Numbers After Self",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+of+Smaller+Numbers+After+Self",
    "explanation": "During merge sort, count how many right-side numbers move in front of each left-side number."
  },
  {
    "id": 1327,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Disjoint Set Union (Union Find)",
    "title": "Count of Range Sum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/count-of-range-sum/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+of+Range+Sum",
    "explanation": "Merge sort the prefix sums and count the pairs whose difference lies in the range."
  },
  {
    "id": 1286,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Multi-Source BFS",
    "title": "Walls and Gates",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/walls-and-gates/",
    "youtubeUrl": "https://www.youtube.com/watch?v=e69C6xhiSQE",
    "explanation": "Start BFS from all gates at once; the first time a room is reached is its shortest distance."
  },
  {
    "id": 1310,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Multi-Source BFS",
    "title": "Minimum Height Trees",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-height-trees/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Minimum+Height+Trees",
    "explanation": "Remove the leaves layer by layer; the last one or two nodes are the answer."
  },
  {
    "id": 1126,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Multi-Source BFS",
    "title": "Word Ladder II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-ladder-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=AD4SFl7tu7I",
    "explanation": "BFS for the levels, then backtrack to rebuild all shortest paths."
  },
  {
    "id": 1127,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Multi-Source BFS",
    "title": "Word Ladder",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-ladder/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tRPda0rcf8E",
    "explanation": "BFS over words, changing one letter at a time."
  },
  {
    "id": 1301,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Multi-Source BFS",
    "title": "Remove Invalid Parentheses",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/remove-invalid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Remove+Invalid+Parentheses",
    "explanation": "BFS by removing one bracket at a time; the first level with valid strings is the answer."
  },
  {
    "id": 1317,
    "step": "Graphs & Disjoint Set",
    "subtopic": "Multi-Source BFS",
    "title": "Shortest Distance from All Buildings",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-distance-from-all-buildings/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Distance+from+All+Buildings",
    "explanation": "BFS from each building; add up the distances and keep only cells that every building can reach."
  },
  {
    "id": 1332,
    "step": "Advanced Graphs",
    "subtopic": "Eulerian Path (Hierholzer's Algorithm)",
    "title": "Reconstruct Itinerary",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/reconstruct-itinerary/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZyB_gQ8vqGA",
    "explanation": "Visit the smallest destination first, add an airport when it has no tickets left, then reverse the list."
  },
  {
    "id": 1269,
    "step": "Advanced Graphs",
    "subtopic": "Topological Sort (Kahn's Indegree / DFS)",
    "title": "Alien Dictionary",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/alien-dictionary/",
    "youtubeUrl": "https://www.youtube.com/watch?v=U3N_je7tWAs",
    "explanation": "The first different letter of two neighbouring words gives one edge; then do a topological sort."
  },
  {
    "id": 1070,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/climbing-stairs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=mLfjzJsN8us",
    "explanation": "Fibonacci DP transition."
  },
  {
    "id": 1091,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Decode Ways",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/decode-ways/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6aEyTjOwlJU",
    "explanation": "Ways at i = ways using one digit (if it is not 0) + ways using two digits (if 10 to 26)."
  },
  {
    "id": 1096,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Unique Binary Search Trees",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-binary-search-trees/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Ox0TenN3Zpg",
    "explanation": "Each number can be the root: multiply the number of left trees by the number of right trees and add up."
  },
  {
    "id": 1152,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Maximum Product Subarray",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-product-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lXVy6YWFcRM",
    "explanation": "Track max_prod and min_prod at each index due to negative numbers."
  },
  {
    "id": 1264,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Ugly Number II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/ugly-number-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Ugly+Number+II",
    "explanation": "Every ugly number is an earlier one times 2, 3 or 5; keep one pointer for each."
  },
  {
    "id": 1276,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Paint Fence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/paint-fence/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Paint+Fence",
    "explanation": "The last two posts are either the same or different; keep one count for each case."
  },
  {
    "id": 1313,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Super Ugly Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/super-ugly-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Super+Ugly+Number",
    "explanation": "The same as Ugly Number II, with one pointer for each prime in the list."
  },
  {
    "id": 1343,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Integer Break",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/integer-break/",
    "youtubeUrl": "https://www.youtube.com/watch?v=in6QbUPMJ3I",
    "explanation": "Break off 3s as long as the rest is more than 4."
  },
  {
    "id": 1132,
    "step": "1D Dynamic Programming",
    "subtopic": "Fibonacci State Transition",
    "title": "Palindrome Partitioning II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-partitioning-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_H8V5hJUGd0",
    "explanation": "Cut after every palindromic prefix and take the minimum."
  },
  {
    "id": 1198,
    "step": "1D Dynamic Programming",
    "subtopic": "Non-Adjacent House Selection",
    "title": "House Robber",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber/",
    "youtubeUrl": "https://www.youtube.com/watch?v=GrMBfJNk_NY",
    "explanation": "Take this one plus the best up to i - 2, or skip it."
  },
  {
    "id": 1213,
    "step": "1D Dynamic Programming",
    "subtopic": "Non-Adjacent House Selection",
    "title": "House Robber II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3WaxQMELSkw",
    "explanation": "Solve twice: without the first house and without the last one."
  },
  {
    "id": 1256,
    "step": "1D Dynamic Programming",
    "subtopic": "Non-Adjacent House Selection",
    "title": "Paint House",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/paint-house/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-w67-4tnH5U",
    "explanation": "For each house, take the colour's cost plus the cheaper of the other two colours from the house before."
  },
  {
    "id": 1337,
    "step": "1D Dynamic Programming",
    "subtopic": "Non-Adjacent House Selection",
    "title": "House Robber III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber-iii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nHR8ytpzz7c",
    "explanation": "Return two values for each node: the best with it robbed and the best without it."
  },
  {
    "id": 1139,
    "step": "1D Dynamic Programming",
    "subtopic": "Unbounded Knapsack (Coin Change)",
    "title": "Word Break",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-break/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Sx9NNgInc3A",
    "explanation": "Try every prefix that is in the dictionary and remember the indices that already failed."
  },
  {
    "id": 1279,
    "step": "1D Dynamic Programming",
    "subtopic": "Unbounded Knapsack (Coin Change)",
    "title": "Perfect Squares",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/perfect-squares/",
    "youtubeUrl": "https://www.youtube.com/watch?v=HLZLwjzIVGo",
    "explanation": "Coin change where the coins are 1, 4, 9, 16 and so on."
  },
  {
    "id": 1322,
    "step": "1D Dynamic Programming",
    "subtopic": "Unbounded Knapsack (Coin Change)",
    "title": "Coin Change",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/coin-change/",
    "youtubeUrl": "https://www.youtube.com/watch?v=myPeWb3Y68A",
    "explanation": "Fewest coins for each amount; a coin can be reused."
  },
  {
    "id": 1300,
    "step": "1D Dynamic Programming",
    "subtopic": "Subsequence / LIS Binary Search",
    "title": "Longest Increasing Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=on2hvxBXJH4",
    "explanation": "Extend the best chain that ends in a smaller value."
  },
  {
    "id": 1354,
    "step": "1D Dynamic Programming",
    "subtopic": "Subsequence / LIS Binary Search",
    "title": "Russian Doll Envelopes",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/russian-doll-envelopes/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Russian+Doll+Envelopes",
    "explanation": "Sort by width going up and height going down, then find the longest increasing subsequence of heights."
  },
  {
    "id": 1169,
    "step": "Greedy Algorithms",
    "subtopic": "Boyer-Moore Majority Voting",
    "title": "Majority Element",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/majority-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nP_ns3uSh80",
    "explanation": "Boyer-Moore Voting algorithm."
  },
  {
    "id": 1229,
    "step": "Greedy Algorithms",
    "subtopic": "Boyer-Moore Majority Voting",
    "title": "Majority Element II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/majority-element-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=vwZj1K0e9U8",
    "explanation": "Extended Boyer-Moore with 2 candidates and 2 count variables."
  },
  {
    "id": 1053,
    "step": "Greedy Algorithms",
    "subtopic": "Kadane's Subarray Maximum",
    "title": "Maximum Subarray",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=5WZl3MMT0Eg",
    "explanation": "sum += num, max_sum = max(max_sum, sum). Reset sum = 0 if sum < 0."
  },
  {
    "id": 1045,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Jump Game II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7SBVnw7GSTk",
    "explanation": "Count a jump each time the current range ends."
  },
  {
    "id": 1055,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Jump Game",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tZAa_jJ3SwQ",
    "explanation": "Track the farthest reachable index; fail if you stand beyond it."
  },
  {
    "id": 1122,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Best Time to Buy and Sell Stock II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nGJmxkUJQGs",
    "explanation": "Add up every rise from one day to the next."
  },
  {
    "id": 1134,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Gas Station",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/gas-station/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lJwbPZGo05A",
    "explanation": "If the tank goes below 0 at station i, the start must be after i. The total gas must cover the total cost."
  },
  {
    "id": 1179,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Largest Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/largest-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WDx6Y4i4xJ8",
    "explanation": "Compare two numbers as text: a goes before b if a + b is larger than b + a."
  },
  {
    "id": 1280,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Wiggle Sort",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/wiggle-sort/",
    "youtubeUrl": "https://www.youtube.com/watch?v=vGsyTE4s34w",
    "explanation": "Go through once and swap neighbours that break the rule for even or odd positions."
  },
  {
    "id": 1135,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Candy",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/candy/",
    "youtubeUrl": "https://www.youtube.com/watch?v=IIqVFvKE6RY",
    "explanation": "One pass from the left, one from the right, and take the larger value."
  },
  {
    "id": 1330,
    "step": "Greedy Algorithms",
    "subtopic": "Reachable Index Greedy",
    "title": "Patching Array",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/patching-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Patching+Array",
    "explanation": "Track the smallest sum you cannot make; if the next number is too big, add that sum itself as a patch."
  },
  {
    "id": 1252,
    "step": "Intervals",
    "subtopic": "Interval Sorting & Overlap Merging",
    "title": "Meeting Rooms",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/meeting-rooms/",
    "youtubeUrl": "https://www.youtube.com/watch?v=PaJxqZVPhbg",
    "explanation": "Sort by start time; any meeting that starts before the previous one ends is a clash."
  },
  {
    "id": 1056,
    "step": "Intervals",
    "subtopic": "Interval Sorting & Overlap Merging",
    "title": "Merge Intervals",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/merge-intervals/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2JzRBPFYbKE",
    "explanation": "Sort by start time. Merge current with prev if curr.start <= prev.end."
  },
  {
    "id": 1253,
    "step": "Intervals",
    "subtopic": "Interval Sorting & Overlap Merging",
    "title": "Meeting Rooms II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/meeting-rooms-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FdzJmTCVyJU",
    "explanation": "Keep the end times in a min heap; reuse a room if the earliest end is not after the next start."
  },
  {
    "id": 1057,
    "step": "Intervals",
    "subtopic": "Interval Insertion & Splitting",
    "title": "Insert Interval",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/insert-interval/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xxRE-46OCC8",
    "explanation": "Copy the ones before, merge the overlapping ones, copy the ones after."
  },
  {
    "id": 1352,
    "step": "Intervals",
    "subtopic": "Interval Insertion & Splitting",
    "title": "Data Stream as Disjoint Intervals",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/data-stream-as-disjoint-intervals/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FavoZjPIWpo",
    "explanation": "Keep the intervals sorted by start and join the new number with a neighbour on either side."
  },
  {
    "id": 1202,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Happy Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/happy-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ljz85bxOYJ0",
    "explanation": "Replace the number by the sum of squared digits; if a value repeats, it will never reach 1."
  },
  {
    "id": 1246,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Strobogrammatic Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/strobogrammatic-number/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Strobogrammatic+Number",
    "explanation": "Compare from both ends using the pairs 0-0, 1-1, 8-8, 6-9 and 9-6."
  },
  {
    "id": 1258,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Add Digits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/add-digits/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Add+Digits",
    "explanation": "Keep summing digits until one is left, then notice the pattern with n % 9."
  },
  {
    "id": 1263,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Ugly Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/ugly-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=M0Zay1Qr9ws",
    "explanation": "Divide by 2, 3 and 5 while you can; the result must be 1."
  },
  {
    "id": 1166,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Fraction to Recurring Decimal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/fraction-to-recurring-decimal/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Fraction+to+Recurring+Decimal",
    "explanation": "Do long division and store the position of each remainder; a repeated remainder starts the repeating part."
  },
  {
    "id": 1172,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Factorial Trailing Zeroes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/factorial-trailing-zeroes/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Factorial+Trailing+Zeroes",
    "explanation": "Count the factors of 5: n / 5 + n / 25 + n / 125 and so on."
  },
  {
    "id": 1204,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Count Primes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-primes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=g5Fuxn_AvSk",
    "explanation": "Cross out the multiples of each prime, starting from p * p."
  },
  {
    "id": 1357,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Count Numbers with Unique Digits",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-numbers-with-unique-digits/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Count+Numbers+with+Unique+Digits",
    "explanation": "The first digit has 9 choices, the next 9, then 8, 7 and so on; add up all the lengths."
  },
  {
    "id": 1233,
    "step": "Math & Geometry",
    "subtopic": "Floyd Cycle Digit Sum (Happy Number)",
    "title": "Number of Digit One",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-digit-one/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Number+of+Digit+One",
    "explanation": "For each place (ones, tens, hundreds), count how often a 1 appears there from the higher, current and lower digits."
  },
  {
    "id": 1048,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Rotate Image",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-image/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Z0R2u6gd3GU",
    "explanation": "Turning clockwise is the same as swapping rows with columns and then reversing every row."
  },
  {
    "id": 1050,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Pow(x, n)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/powx-n/",
    "youtubeUrl": "https://www.youtube.com/watch?v=l0YC3876qxg",
    "explanation": "Halve the power: square x when n is even, take one x out when n is odd."
  },
  {
    "id": 1054,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Spiral Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/spiral-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3Zv-s9UUrFM",
    "explanation": "Keep four borders and move each one inwards after reading that side."
  },
  {
    "id": 1311,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Sparse Matrix Multiplication",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sparse-matrix-multiplication/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sparse+Matrix+Multiplication",
    "explanation": "Skip the zeros: multiply only when the value in the first matrix is not 0."
  },
  {
    "id": 1348,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Design Tic-Tac-Toe",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-tic-tac-toe/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Design+Tic-Tac-Toe",
    "explanation": "Keep one counter per row, column and diagonal, +1 for one player and -1 for the other."
  },
  {
    "id": 1356,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Line Reflection",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/line-reflection/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Line+Reflection",
    "explanation": "The line must be halfway between the smallest and largest x; check that every point has its mirror."
  },
  {
    "id": 1149,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Max Points on a Line",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/max-points-on-a-line/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Bb9lOXUOnFw",
    "explanation": "For each point, count the slopes to all the others; store a slope as a reduced fraction."
  },
  {
    "id": 1335,
    "step": "Math & Geometry",
    "subtopic": "Matrix Transpose & Rotation",
    "title": "Self Crossing",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/self-crossing/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Self+Crossing",
    "explanation": "Each new line can cross only the 3rd, 4th or 5th line before it, so check those three cases."
  },
  {
    "id": 1136,
    "step": "Bit Manipulation",
    "subtopic": "Bitwise XOR Cancellation",
    "title": "Single Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/single-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bYWLJb3vCWY",
    "explanation": "XOR all elements. Duplicates cancel out."
  },
  {
    "id": 1268,
    "step": "Bit Manipulation",
    "subtopic": "Bitwise XOR Cancellation",
    "title": "Missing Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/missing-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WnPLSRLSANE",
    "explanation": "XOR sum 0..N with XOR sum of array elements."
  },
  {
    "id": 1191,
    "step": "Bit Manipulation",
    "subtopic": "Brian Kernighan's Bit Count",
    "title": "Number of 1 Bits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-1-bits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=5Km3utixwZs",
    "explanation": "n = n & (n-1) loop count."
  },
  {
    "id": 1231,
    "step": "Bit Manipulation",
    "subtopic": "Brian Kernighan's Bit Count",
    "title": "Power of Two",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-two/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Power+of+Two",
    "explanation": "N > 0 and (N & (N - 1)) == 0."
  },
  {
    "id": 1326,
    "step": "Bit Manipulation",
    "subtopic": "Brian Kernighan's Bit Count",
    "title": "Power of Three",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-three/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Power+of+Three",
    "explanation": "Divide by 3 while you can and check that you end at 1."
  },
  {
    "id": 1338,
    "step": "Bit Manipulation",
    "subtopic": "Brian Kernighan's Bit Count",
    "title": "Counting Bits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/counting-bits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RyBM56RIWrM",
    "explanation": "bits[i] = bits[i / 2] + (i % 2)."
  },
  {
    "id": 1342,
    "step": "Bit Manipulation",
    "subtopic": "Brian Kernighan's Bit Count",
    "title": "Power of Four",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-four/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Power+of+Four",
    "explanation": "It must be a power of 2, and its single 1 bit must be in an even position (counting from 0)."
  },
  {
    "id": 1190,
    "step": "Bit Manipulation",
    "subtopic": "Bit Masking & Bit Shifts",
    "title": "Reverse Bits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-bits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UcoN6UjAI64",
    "explanation": "Move the result left, add the last bit of n, move n right, and do this 32 times."
  },
  {
    "id": 1029,
    "step": "Bit Manipulation",
    "subtopic": "Bit Masking & Bit Shifts",
    "title": "Divide Two Integers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/divide-two-integers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pBD4B1tzgVc",
    "explanation": "Subtract the largest divisor * 2^k that still fits, and add 2^k to the answer."
  },
  {
    "id": 1089,
    "step": "Bit Manipulation",
    "subtopic": "Bit Masking & Bit Shifts",
    "title": "Gray Code",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/gray-code/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Gray+Code",
    "explanation": "The i-th code is i ^ (i >> 1)."
  },
  {
    "id": 1137,
    "step": "Bit Manipulation",
    "subtopic": "Bit Masking & Bit Shifts",
    "title": "Single Number II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-number-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Single+Number+II",
    "explanation": "Count each bit across all numbers; what is left after % 3 belongs to the answer."
  },
  {
    "id": 1201,
    "step": "Bit Manipulation",
    "subtopic": "Bit Masking & Bit Shifts",
    "title": "Bitwise AND of Numbers Range",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/bitwise-and-of-numbers-range/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Bitwise+AND+of+Numbers+Range",
    "explanation": "Shift both numbers right until they are equal, then shift back; only the common left part survives."
  },
  {
    "id": 1260,
    "step": "Bit Manipulation",
    "subtopic": "Bit Masking & Bit Shifts",
    "title": "Single Number III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-number-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Single+Number+III",
    "explanation": "Rightmost set bit partition into 2 groups."
  },
  {
    "id": 1318,
    "step": "Bit Manipulation",
    "subtopic": "Bit Masking & Bit Shifts",
    "title": "Maximum Product of Word Lengths",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-product-of-word-lengths/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Maximum+Product+of+Word+Lengths",
    "explanation": "Turn each word into a 26-bit mask; two words share no letters when mask1 & mask2 is 0."
  },
  {
    "id": 1062,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Unique Paths",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-paths/",
    "youtubeUrl": "https://www.youtube.com/watch?v=sdE0A2Oxofw",
    "explanation": "dp[i][j] = dp[i-1][j] + dp[i][j-1]."
  },
  {
    "id": 1063,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Unique Paths II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-paths-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TmhpgXScLyY",
    "explanation": "The same as unique paths, but an obstacle contributes 0."
  },
  {
    "id": 1064,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Minimum Path Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_rgTlyky1uQ",
    "explanation": "Cell value plus the smaller of top and left."
  },
  {
    "id": 1120,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Triangle",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/triangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=SrP-PiLSYC0",
    "explanation": "Work from the bottom row up."
  },
  {
    "id": 1221,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Maximal Square",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximal-square/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6X7Ha2PrDmM",
    "explanation": "1 + the smallest of top, left and diagonal."
  },
  {
    "id": 1174,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Dungeon Game",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/dungeon-game/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Dungeon+Game",
    "explanation": "Work backwards from the princess: the least health needed at a cell depends on the cheaper next cell, and is at least 1."
  },
  {
    "id": 1265,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Paint House II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/paint-house-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Paint+House+II",
    "explanation": "From the previous house, remember only the cheapest and second cheapest colour."
  },
  {
    "id": 1329,
    "step": "2D Dynamic Programming",
    "subtopic": "Grid Path Sum DP",
    "title": "Longest Increasing Path in a Matrix",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wCc_nd-GiEc",
    "explanation": "DFS from each cell to larger neighbours and store the result of every cell."
  },
  {
    "id": 1097,
    "step": "2D Dynamic Programming",
    "subtopic": "Longest Common Subsequence (LCS)",
    "title": "Interleaving String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/interleaving-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3Rw3p9LrgvE",
    "explanation": "dp[i][j]: can the first i letters of s1 and the first j letters of s2 form the first i + j letters of s3?"
  },
  {
    "id": 1115,
    "step": "2D Dynamic Programming",
    "subtopic": "Longest Common Subsequence (LCS)",
    "title": "Distinct Subsequences",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/distinct-subsequences/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nVG7eTiD2bY",
    "explanation": "On a match, add the ways of using it and of skipping it."
  },
  {
    "id": 1309,
    "step": "2D Dynamic Programming",
    "subtopic": "State Machine DP (Cooldown / Stock)",
    "title": "Best Time to Buy and Sell Stock with Cooldown",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    "youtubeUrl": "https://www.youtube.com/watch?v=I7j0F7AHpb8",
    "explanation": "After selling, the next buy starts from day + 2."
  },
  {
    "id": 1123,
    "step": "2D Dynamic Programming",
    "subtopic": "State Machine DP (Cooldown / Stock)",
    "title": "Best Time to Buy and Sell Stock III",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-uQGzhYj8BQ",
    "explanation": "Add a transactions-left state with at most 2."
  },
  {
    "id": 1188,
    "step": "2D Dynamic Programming",
    "subtopic": "State Machine DP (Cooldown / Stock)",
    "title": "Best Time to Buy and Sell Stock IV",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
    "youtubeUrl": "https://www.youtube.com/watch?v=IV1dHbk5CDc",
    "explanation": "The same as stock III with k transactions."
  },
  {
    "id": 1072,
    "step": "2D Dynamic Programming",
    "subtopic": "Interval Range DP (Burst Balloons)",
    "title": "Edit Distance",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/edit-distance/",
    "youtubeUrl": "https://www.youtube.com/watch?v=fJaKO8FbDdo",
    "explanation": "1 + min(insert, delete, replace)."
  },
  {
    "id": 1010,
    "step": "2D Dynamic Programming",
    "subtopic": "Interval Range DP (Burst Balloons)",
    "title": "Regular Expression Matching",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/regular-expression-matching/",
    "youtubeUrl": "https://www.youtube.com/watch?v=HAA8mgxlov8",
    "explanation": "For \"x*\" there are two choices: skip it, or use it once if the letter matches and stay on it."
  },
  {
    "id": 1044,
    "step": "2D Dynamic Programming",
    "subtopic": "Interval Range DP (Burst Balloons)",
    "title": "Wildcard Matching",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/wildcard-matching/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZmlQ3vgAOMo",
    "explanation": "A star matches nothing, or eats one more character."
  },
  {
    "id": 1087,
    "step": "2D Dynamic Programming",
    "subtopic": "Interval Range DP (Burst Balloons)",
    "title": "Scramble String",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/scramble-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Scramble+String",
    "explanation": "Try every split, both swapped and not swapped, and remember the answers."
  },
  {
    "id": 1312,
    "step": "2D Dynamic Programming",
    "subtopic": "Interval Range DP (Burst Balloons)",
    "title": "Burst Balloons",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/burst-balloons/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Yz4LlDSlkns",
    "explanation": "Choose the balloon that bursts LAST in each range."
  },
  {
    "id": 1175,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Combine Two Tables",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/combine-two-tables/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Combine+Two+Tables",
    "explanation": "Use LEFT JOIN, so people without an address still appear."
  },
  {
    "id": 1181,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Employees Earning More Than Their Managers",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/employees-earning-more-than-their-managers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Employees+Earning+More+Than+Their+Managers",
    "explanation": "Join the table with itself: the employee's managerId equals the manager's id."
  },
  {
    "id": 1182,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Duplicate Emails",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/duplicate-emails/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Duplicate+Emails",
    "explanation": "GROUP BY email HAVING COUNT(*) > 1."
  },
  {
    "id": 1183,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Customers Who Never Order",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/customers-who-never-order/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Customers+Who+Never+Order",
    "explanation": "LEFT JOIN the orders and keep the customers where the order is NULL."
  },
  {
    "id": 1196,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Delete Duplicate Emails",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/delete-duplicate-emails/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Delete+Duplicate+Emails",
    "explanation": "Join the table with itself on email and delete the row with the larger id."
  },
  {
    "id": 1197,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Rising Temperature",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/rising-temperature/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Rising+Temperature",
    "explanation": "Join each day with the day before using DATEDIFF = 1 and compare the temperatures."
  },
  {
    "id": 1176,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Second Highest Salary",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/second-highest-salary/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Second+Highest+Salary",
    "explanation": "Take the MAX salary below the overall MAX; it gives NULL when there is none."
  },
  {
    "id": 1177,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Nth Highest Salary",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/nth-highest-salary/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Nth+Highest+Salary",
    "explanation": "Use DISTINCT salary, ORDER BY DESC, LIMIT 1 OFFSET N - 1."
  },
  {
    "id": 1178,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Rank Scores",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rank-scores/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Rank+Scores",
    "explanation": "DENSE_RANK() OVER (ORDER BY score DESC) leaves no gaps in the ranks."
  },
  {
    "id": 1180,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Consecutive Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/consecutive-numbers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Consecutive+Numbers",
    "explanation": "Join three rows with ids in a row, or use LAG to compare with the two rows before."
  },
  {
    "id": 1184,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Department Highest Salary",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/department-highest-salary/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Department+Highest+Salary",
    "explanation": "Find MAX(salary) per department first, then match the employees to it."
  },
  {
    "id": 1185,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Department Top Three Salaries",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/department-top-three-salaries/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Department+Top+Three+Salaries",
    "explanation": "DENSE_RANK() inside each department, then keep ranks 1 to 3."
  },
  {
    "id": 1262,
    "step": "SQL & Shell",
    "subtopic": "SQL Queries",
    "title": "Trips and Users",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/trips-and-users/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Trips+and+Users",
    "explanation": "Remove the banned users first, then divide the cancelled trips by all trips for each day."
  },
  {
    "id": 1193,
    "step": "SQL & Shell",
    "subtopic": "Shell Scripting",
    "title": "Valid Phone Numbers",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-phone-numbers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Valid+Phone+Numbers",
    "explanation": "Use grep with a pattern for both formats, with ^ and $ at the ends."
  },
  {
    "id": 1195,
    "step": "SQL & Shell",
    "subtopic": "Shell Scripting",
    "title": "Tenth Line",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/tenth-line/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Tenth+Line",
    "explanation": "sed -n '10p' file.txt prints only line 10."
  },
  {
    "id": 1192,
    "step": "SQL & Shell",
    "subtopic": "Shell Scripting",
    "title": "Word Frequency",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-frequency/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Word+Frequency",
    "explanation": "Put one word on each line with tr, then sort, uniq -c, and sort by count."
  },
  {
    "id": 1194,
    "step": "SQL & Shell",
    "subtopic": "Shell Scripting",
    "title": "Transpose File",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/transpose-file/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Transpose+File",
    "explanation": "In awk, add each field to the text of its column and print all the columns at the end."
  },
  {
    "id": 1035,
    "step": "Binary Search",
    "subtopic": "Standard Sorted Search",
    "title": "Search Insert Position",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/search-insert-position/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6zhGS79oQ4k",
    "explanation": "Identical to lower bound binary search."
  },
  {
    "id": 1069,
    "step": "Binary Search",
    "subtopic": "Standard Sorted Search",
    "title": "Sqrt(x)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/sqrtx/",
    "youtubeUrl": "https://www.youtube.com/watch?v=zdMhGxRWutQ",
    "explanation": "BS range [1, N]. Check mid * mid <= N."
  },
  {
    "id": 1278,
    "step": "Binary Search",
    "subtopic": "Standard Sorted Search",
    "title": "First Bad Version",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/first-bad-version/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+First+Bad+Version",
    "explanation": "Find the first true: if mid is bad, keep it and go left; otherwise go right."
  },
  {
    "id": 1275,
    "step": "Binary Search",
    "subtopic": "Standard Sorted Search",
    "title": "H-Index II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/h-index-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+H-Index+II",
    "explanation": "Find the first index i where citations[i] >= n - i; the answer is n - i."
  },
  {
    "id": 1162,
    "step": "Binary Search",
    "subtopic": "Search Space on Answers (Min/Max)",
    "title": "Find Peak Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-peak-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cXxmbemS6XM",
    "explanation": "If arr[mid] < arr[mid+1], peak is in right half; else left."
  },
  {
    "id": 1033,
    "step": "Binary Search",
    "subtopic": "Rotated Sorted Search",
    "title": "Search in Rotated Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=r3pMQ8-Ad5s",
    "explanation": "Identify sorted half (left/right) and check target bounds."
  },
  {
    "id": 1081,
    "step": "Binary Search",
    "subtopic": "Rotated Sorted Search",
    "title": "Search in Rotated Sorted Array II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=w2G2W8l__pc",
    "explanation": "If arr[low] == arr[mid] == arr[high], low++ and high--."
  },
  {
    "id": 1153,
    "step": "Binary Search",
    "subtopic": "Rotated Sorted Search",
    "title": "Find Minimum in Rotated Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nhEMDKMB44g",
    "explanation": "Pick sorted half's min element and eliminate sorted half."
  },
  {
    "id": 1154,
    "step": "Binary Search",
    "subtopic": "Rotated Sorted Search",
    "title": "Find Minimum in Rotated Sorted Array II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Find+Minimum+in+Rotated+Sorted+Array+II",
    "explanation": "Compare the middle with the right end; when they are equal, just move the right end one step left."
  },
  {
    "id": 1074,
    "step": "Binary Search",
    "subtopic": "2D Matrix Binary Search",
    "title": "Search a 2D Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-a-2d-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZYpYur0znng",
    "explanation": "Treat the matrix as one long sorted array."
  },
  {
    "id": 1240,
    "step": "Binary Search",
    "subtopic": "2D Matrix Binary Search",
    "title": "Search a 2D Matrix II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-a-2d-matrix-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9ZbB397jU4k",
    "explanation": "Start at the top-right corner and drop a row or a column each step."
  },
  {
    "id": 1302,
    "step": "Binary Search",
    "subtopic": "2D Matrix Binary Search",
    "title": "Smallest Rectangle Enclosing Black Pixels",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Smallest+Rectangle+Enclosing+Black+Pixels",
    "explanation": "Binary search each of the four sides: does this row or column contain a black pixel?"
  },
  {
    "id": 1034,
    "step": "Binary Search",
    "subtopic": "Bound Selection (First & Last)",
    "title": "Find First and Last Position of Element in Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=hjR1IYVx9lY",
    "explanation": "Binary search lower bound and upper bound - 1."
  },
  {
    "id": 1004,
    "step": "Binary Search",
    "subtopic": "Bound Selection (First & Last)",
    "title": "Median of Two Sorted Arrays",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NTop3VTjmxk",
    "explanation": "Partition smaller array using BS such that left half max <= right half min."
  },
  {
    "id": 1026,
    "step": "Two Pointers",
    "subtopic": "In-place Array Modification",
    "title": "Remove Duplicates from Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=37E9ckMDdTk",
    "explanation": "Two pointers i and j. Copy unique elements to index i."
  },
  {
    "id": 1088,
    "step": "Two Pointers",
    "subtopic": "In-place Array Modification",
    "title": "Merge Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/merge-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=n7uwj04E0I4",
    "explanation": "The empty space is at the end, so fill from the back with the larger of the two last elements."
  },
  {
    "id": 1283,
    "step": "Two Pointers",
    "subtopic": "In-place Array Modification",
    "title": "Move Zeroes",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/move-zeroes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Pointer k for zeroes. Swap non-zero element with arr[k]."
  },
  {
    "id": 1075,
    "step": "Two Pointers",
    "subtopic": "In-place Array Modification",
    "title": "Sort Colors",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-colors/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tp8JIuCXBaU",
    "explanation": "Keep three zones: 0s on the left, 2s on the right, and 1s between them."
  },
  {
    "id": 1080,
    "step": "Two Pointers",
    "subtopic": "In-place Array Modification",
    "title": "Remove Duplicates from Sorted Array II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ycAq8iqh0TI",
    "explanation": "Keep an element if it is different from the one two places before the write position."
  },
  {
    "id": 1277,
    "step": "Two Pointers",
    "subtopic": "In-place Array Modification",
    "title": "Find the Celebrity",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-celebrity/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cEadsbTeze4",
    "explanation": "One question always rules out one person; verify the last one left."
  },
  {
    "id": 1324,
    "step": "Two Pointers",
    "subtopic": "In-place Array Modification",
    "title": "Wiggle Sort II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/wiggle-sort-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Wiggle+Sort+II",
    "explanation": "Find the median, then put larger numbers at odd places and smaller ones at even places."
  },
  {
    "id": 1243,
    "step": "Two Pointers",
    "subtopic": "String Comparison with Backspaces",
    "title": "Shortest Word Distance",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-word-distance/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Word+Distance",
    "explanation": "Remember the last position of each word and update the smallest distance as you go."
  },
  {
    "id": 1161,
    "step": "Two Pointers",
    "subtopic": "String Comparison with Backspaces",
    "title": "One Edit Distance",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/one-edit-distance/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+One+Edit+Distance",
    "explanation": "At the first difference, compare the rest of both strings after a replace or after skipping one letter."
  },
  {
    "id": 1244,
    "step": "Two Pointers",
    "subtopic": "String Comparison with Backspaces",
    "title": "Shortest Word Distance II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-word-distance-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Word+Distance+II",
    "explanation": "Store the list of positions for each word, then walk through two lists together."
  },
  {
    "id": 1245,
    "step": "Two Pointers",
    "subtopic": "String Comparison with Backspaces",
    "title": "Shortest Word Distance III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-word-distance-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Word+Distance+III",
    "explanation": "The same as the first version, but when both words are equal, compare with that word's previous position."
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
    "id": 1186,
    "step": "Two Pointers",
    "subtopic": "String Reversal",
    "title": "Reverse Words in a String II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-words-in-a-string-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Reverse+Words+in+a+String+II",
    "explanation": "Reverse the whole string, then reverse each word."
  },
  {
    "id": 1189,
    "step": "Two Pointers",
    "subtopic": "String Reversal",
    "title": "Rotate Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Reversing the whole array brings the last k elements to the front; reversing each part then fixes the order."
  },
  {
    "id": 1125,
    "step": "Two Pointers",
    "subtopic": "Expanding From Center (Palindromes)",
    "title": "Valid Palindrome",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-palindrome/",
    "youtubeUrl": "https://www.youtube.com/watch?v=twuC1F6gLI8",
    "explanation": "Skip anything that is not a letter or digit, lowercase the rest, compare both ends."
  },
  {
    "id": 1005,
    "step": "Two Pointers",
    "subtopic": "Expanding From Center (Palindromes)",
    "title": "Longest Palindromic Substring",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-palindromic-substring/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XYQecbcd6_c",
    "explanation": "Expand around every centre, once for odd and once for even length."
  },
  {
    "id": 1214,
    "step": "Two Pointers",
    "subtopic": "Expanding From Center (Palindromes)",
    "title": "Shortest Palindrome",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-palindrome/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Shortest+Palindrome",
    "explanation": "Find the longest palindromic prefix with an LPS array."
  },
  {
    "id": 1011,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "Container With Most Water",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/container-with-most-water/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UuiTKBwPgAo",
    "explanation": "Always move the shorter wall."
  },
  {
    "id": 1015,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "3Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=DhFh8Kw7ymk",
    "explanation": "Sort array. Fix i, use two pointers j and k for target -nums[i]."
  },
  {
    "id": 1016,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "3Sum Closest",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum-closest/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+3Sum+Closest",
    "explanation": "Sort, fix one number, and close in on the target from both ends."
  },
  {
    "id": 1018,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "4Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/4sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eD95WRfh81c",
    "explanation": "Fix pointers i and j, use two pointers k and l. Skip duplicates."
  },
  {
    "id": 1167,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "Two Sum II - Input Array Is Sorted",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cQ1Oz4ckceM",
    "explanation": "Too small: move left forward. Too big: move right back."
  },
  {
    "id": 1259,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "3Sum Smaller",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum-smaller/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+3Sum+Smaller",
    "explanation": "Sort and fix one number; if the sum is small enough, every pair between left and right counts, so add right - left."
  },
  {
    "id": 1360,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "Sort Transformed Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-transformed-array/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Sort+Transformed+Array",
    "explanation": "The curve is highest or lowest at the ends, so fill the answer from one side depending on the sign of a."
  },
  {
    "id": 1042,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "Trapping Rain Water",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/trapping-rain-water/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1_5VuquLbXg",
    "explanation": "Two pointers min(leftMax, rightMax) - height."
  },
  {
    "id": 1296,
    "step": "Two Pointers",
    "subtopic": "Converging (Sorted Array Target Sum)",
    "title": "Best Meeting Point",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/best-meeting-point/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=leetcode+Best+Meeting+Point",
    "explanation": "The best point is the median of the rows and the median of the columns, found separately."
  }
];
