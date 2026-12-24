// Striver A2Z DSA Sheet - 467 questions, no repeats.
// Order: basics (array, string, logical) first, Binary Search and Two Pointers last.
// Inside every subtopic: Easy, then Medium, then Hard.

const striverSheetData = [
  {
    "id": 60,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Linear Search",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/who-will-win-1587115621/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Iterate elements and compare with target."
  },
  {
    "id": 53,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Largest Element in Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/largest-element-in-array2846/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=37E9ckMDdTk",
    "explanation": "Single pass tracking max variable."
  },
  {
    "id": 54,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Second Largest Element without Sorting",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/second-largest3735/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=37E9ckMDdTk",
    "explanation": "Single pass maintaining largest and second_largest."
  },
  {
    "id": 55,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Check if Array is Sorted and Rotated",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/",
    "youtubeUrl": "https://www.youtube.com/watch?v=37E9ckMDdTk",
    "explanation": "Count drop points where nums[i] > nums[(i+1)%N]. Must be <= 1.",
    "askedAt": [
      "Visa",
      "Infosys"
    ]
  },
  {
    "id": 57,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Left Rotate Array by One Place",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Save arr[0], shift elements left, place saved temp at end.",
    "askedAt": [
      "Oracle",
      "Zoho",
      "Accenture",
      "Deloitte",
      "American Express"
    ]
  },
  {
    "id": 59,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Move Zeros to End",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/move-zeroes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Pointer k for zeroes. Swap non-zero element with arr[k].",
    "askedAt": [
      "Oracle",
      "SAP",
      "IBM",
      "Qualcomm",
      "Zoho"
    ]
  },
  {
    "id": 56,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Remove Duplicates from Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=37E9ckMDdTk",
    "explanation": "Two pointers i and j. Copy unique elements to index i.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "IBM",
      "Accenture",
      "Deloitte"
    ]
  },
  {
    "id": 63,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Maximum Consecutive Ones",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/max-consecutive-ones/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bYWLJb3vCWY",
    "explanation": "Track streak for 1s, update max, reset when 0 is met.",
    "askedAt": [
      "Accenture"
    ]
  },
  {
    "id": 62,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Find Missing Number in Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/missing-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WnPLSRLSANE",
    "explanation": "XOR sum 0..N with XOR sum of array elements.",
    "askedAt": [
      "Zoho",
      "Infosys"
    ]
  },
  {
    "id": 64,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Find Single Number (Appears once)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/single-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bYWLJb3vCWY",
    "explanation": "XOR all elements. Duplicates cancel out.",
    "askedAt": [
      "Qualcomm",
      "Infosys"
    ]
  },
  {
    "id": 67,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "2Sum Problem",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UXDSeD9mN-k",
    "explanation": "HashMap mapping target - num -> index.",
    "askedAt": [
      "Oracle",
      "SAP",
      "Cisco",
      "IBM",
      "Intel"
    ]
  },
  {
    "id": 69,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Majority Element (> N/2 times)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/majority-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nP_ns3uSh80",
    "explanation": "Boyer-Moore Voting algorithm.",
    "askedAt": [
      "Oracle",
      "IBM",
      "Qualcomm",
      "Accenture",
      "Infosys"
    ]
  },
  {
    "id": 75,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Leaders in an Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=cHrH9CQ8pmY",
    "explanation": "Traverse right to left, keep track of max_from_right."
  },
  {
    "id": 72,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Stock Buy and Sell",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "youtubeUrl": "https://www.youtube.com/watch?v=excAOvwF_Wk",
    "explanation": "Track min_price so far, max_profit = max(max_profit, price - min_price).",
    "askedAt": [
      "Oracle",
      "SAP",
      "Cisco",
      "IBM",
      "Zoho"
    ]
  },
  {
    "id": 88,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Merge Two Sorted Arrays Without Extra Space",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/merge-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=n7uwj04E0I4",
    "explanation": "Gap algorithm (shell sort technique) or swap from end.",
    "askedAt": [
      "Cisco",
      "IBM",
      "Qualcomm",
      "Zoho",
      "Accenture"
    ]
  },
  {
    "id": 89,
    "step": "Basic Array Problems",
    "subtopic": "Easy",
    "title": "Find Missing and Repeating Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=2D0D8HE6uak",
    "explanation": "Math equations for sum and sum of squares or XOR partitioning."
  },
  {
    "id": 58,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Rotate Array by K Places",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Reverse first k elements, reverse rest, reverse entire array.",
    "askedAt": [
      "Oracle",
      "Zoho",
      "Accenture",
      "Deloitte",
      "American Express"
    ]
  },
  {
    "id": 61,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Union of Two Sorted Arrays",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=wvcQg43_V8U",
    "explanation": "Two pointers on both arrays, append smaller unique elements."
  },
  {
    "id": 68,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Sort Array of 0s, 1s and 2s",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-colors/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tp8JIuCXBaU",
    "explanation": "Dutch National Flag algorithm using low, mid, high pointers.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "IBM",
      "ServiceNow",
      "Visa"
    ]
  },
  {
    "id": 73,
    "step": "Basic Array Problems",
    "subtopic": "Medium",
    "title": "Rearrange Array Elements by Sign",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rearrange-array-elements-by-sign/",
    "youtubeUrl": "https://www.youtube.com/watch?v=h4aBagy4Uok",
    "explanation": "Place positives at even indices and negatives at odd indices."
  },
  {
    "id": 2001,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Reverse a String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_d0T_2Lk2qA",
    "explanation": "Swap the first and last characters and walk inwards until the two ends meet.",
    "askedAt": [
      "Qualcomm",
      "Siemens"
    ]
  },
  {
    "id": 2002,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Valid Palindrome",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-palindrome/",
    "youtubeUrl": "https://www.youtube.com/watch?v=twuC1F6gLI8",
    "explanation": "Skip anything that is not a letter or digit, lowercase the rest, compare both ends.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "Zoho",
      "Accenture",
      "Deloitte"
    ]
  },
  {
    "id": 121,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Valid Anagram",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-anagram/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9UtInBqnCgA",
    "explanation": "Character frequency count match.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "IBM",
      "Zoho",
      "Accenture"
    ]
  },
  {
    "id": 2003,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "First Unique Character in a String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/first-unique-character-in-a-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+First+Unique+Character+in+a+String",
    "explanation": "Count every letter once, then scan again and return the first letter whose count is 1.",
    "askedAt": [
      "Oracle",
      "IBM",
      "Zoho",
      "Deloitte",
      "Visa"
    ]
  },
  {
    "id": 118,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Longest Common Prefix",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/longest-common-prefix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0sWShKIJoo4",
    "explanation": "Sort strings, compare first and last.",
    "askedAt": [
      "Oracle",
      "SAP",
      "IBM",
      "Qualcomm",
      "Zoho"
    ]
  },
  {
    "id": 119,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Isomorphic Strings",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/isomorphic-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7yF-U1hLEqQ",
    "explanation": "Two hash maps for 1-to-1 character mappings.",
    "askedAt": [
      "Oracle",
      "Zoho",
      "Accenture",
      "American Express"
    ]
  },
  {
    "id": 120,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Rotate String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Rotate+String",
    "explanation": "Check string length match and goal in s+s.",
    "askedAt": [
      "Oracle",
      "Zoho",
      "Wells Fargo"
    ]
  },
  {
    "id": 124,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Roman to Integer",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/roman-to-integer/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3jdxYj3DD98",
    "explanation": "Subtract if symbol < next symbol.",
    "askedAt": [
      "Oracle",
      "IBM",
      "Zoho",
      "Accenture",
      "Deloitte"
    ]
  },
  {
    "id": 2004,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Merge Strings Alternately",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/merge-strings-alternately/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LECWOvTo-Sc",
    "explanation": "Take one letter from each word in turn, then append whatever is left over.",
    "askedAt": [
      "Oracle",
      "IBM",
      "Infosys"
    ]
  },
  {
    "id": 2005,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Reverse Words in a String III",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-words-in-a-string-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Reverse+Words+in+a+String+III",
    "explanation": "Split on spaces, reverse each word on its own, join them back in the same order.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 2006,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Ransom Note",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/ransom-note/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Ransom+Note",
    "explanation": "Count letters in the magazine and subtract as the note uses them; a negative count means no.",
    "askedAt": [
      "SAP"
    ]
  },
  {
    "id": 2007,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Add Strings",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/add-strings/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Add+Strings",
    "explanation": "Add digit by digit from the right with a carry, exactly like on paper.",
    "askedAt": [
      "Oracle",
      "Visa"
    ]
  },
  {
    "id": 117,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Largest Odd Number in String",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/largest-odd-number-in-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Largest+Odd+Number+in+String",
    "explanation": "Find rightmost odd digit."
  },
  {
    "id": 123,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Max Depth of Parentheses",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Max+Depth+of+Parentheses",
    "explanation": "Count depth of open brackets.",
    "askedAt": [
      "Intel"
    ]
  },
  {
    "id": 115,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Remove Outermost Parentheses",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/remove-outermost-parentheses/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Remove+Outermost+Parentheses",
    "explanation": "Track bracket depth count to strip outer parens."
  },
  {
    "id": 2008,
    "step": "Basic String Problems",
    "subtopic": "Easy",
    "title": "Count Binary Substrings",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/count-binary-substrings/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Binary+Substrings",
    "explanation": "Write down the lengths of equal-character groups; each neighbouring pair adds min(a, b).",
    "askedAt": [
      "Oracle",
      "IBM",
      "Wells Fargo"
    ]
  },
  {
    "id": 116,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Reverse Words in a String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-words-in-a-string/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Reverse+Words+in+a+String",
    "explanation": "Extract words, reverse array, join with single space.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "IBM",
      "ServiceNow",
      "Barclays"
    ]
  },
  {
    "id": 122,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Sort Characters by Frequency",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-characters-by-frequency/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Sort+Characters+by+Frequency",
    "explanation": "Frequency bucket sort or max-heap.",
    "askedAt": [
      "IBM",
      "Accenture",
      "Visa"
    ]
  },
  {
    "id": 2009,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/group-anagrams/",
    "youtubeUrl": "https://www.youtube.com/watch?v=vzdNOK2oB2E",
    "explanation": "Words with the same sorted letters (or the same letter counts) share one map key.",
    "askedAt": [
      "Oracle",
      "SAP",
      "Cisco",
      "IBM",
      "FreshWorks"
    ]
  },
  {
    "id": 2010,
    "step": "Basic String Problems",
    "subtopic": "Medium",
    "title": "String Compression",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/string-compression/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+String+Compression",
    "explanation": "Walk through each run of equal characters and write the character plus its count back in place.",
    "askedAt": [
      "Oracle",
      "IBM",
      "ServiceNow",
      "Accenture",
      "Visa"
    ]
  },
  {
    "id": 2011,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Fizz Buzz",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/fizz-buzz/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Fizz+Buzz",
    "explanation": "Test divisibility by 15 first, then 3, then 5; the order of checks is the whole trick.",
    "askedAt": [
      "Cisco",
      "IBM",
      "Mastercard"
    ]
  },
  {
    "id": 2012,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Add Digits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/add-digits/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Add+Digits",
    "explanation": "Keep summing digits until one is left, then notice the pattern with n % 9.",
    "askedAt": [
      "Visa",
      "Infosys"
    ]
  },
  {
    "id": 2013,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Water Bottles",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/water-bottles/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Water+Bottles",
    "explanation": "Act it out: drink, exchange empties, and carry the leftover empties to the next round.",
    "askedAt": [
      "IBM",
      "Accenture"
    ]
  },
  {
    "id": 2014,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Happy Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/happy-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ljz85bxOYJ0",
    "explanation": "Replace the number by the sum of squared digits; if a value repeats, it will never reach 1.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "Accenture",
      "Visa",
      "Infosys"
    ]
  },
  {
    "id": 2015,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Type of Triangle",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/type-of-triangle/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Type+of+Triangle",
    "explanation": "Check whether the sides can form a triangle first, then compare how many sides are equal.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 2016,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Ant on the Boundary",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/ant-on-the-boundary/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Ant+on+the+Boundary",
    "explanation": "Add each move to a running position and count how often it lands on 0.",
    "askedAt": [
      "Accenture"
    ]
  },
  {
    "id": 2017,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Create Target Array in the Given Order",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/create-target-array-in-the-given-order/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Create+Target+Array+in+the+Given+Order",
    "explanation": "Follow the statement literally: insert each value at its index and shift the rest.",
    "askedAt": [
      "Visa"
    ]
  },
  {
    "id": 2018,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Snake in Matrix",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/snake-in-matrix/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Snake+in+Matrix",
    "explanation": "Track row and column for every command, then convert to row * n + column.",
    "askedAt": [
      "IBM"
    ]
  },
  {
    "id": 2019,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Can Place Flowers",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/can-place-flowers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZGxqqjljpUI",
    "explanation": "Plant whenever the left, current and right plots are all empty, then move on.",
    "askedAt": [
      "Oracle",
      "Infosys"
    ]
  },
  {
    "id": 2020,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Baseball Game",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/baseball-game/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Id_tqGdsZQI",
    "explanation": "Keep a list of valid scores and apply each operation exactly as described.",
    "askedAt": [
      "Accenture"
    ]
  },
  {
    "id": 2021,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Rectangle Overlap",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/rectangle-overlap/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Rectangle+Overlap",
    "explanation": "It is easier to describe when they do NOT overlap, then negate that.",
    "askedAt": [
      "Qualcomm"
    ]
  },
  {
    "id": 2022,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Count Distinct Numbers on Board",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/count-distinct-numbers-on-board/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Distinct+Numbers+on+Board",
    "explanation": "Since n % (n - 1) is 1, every smaller number eventually appears; work out what remains.",
    "askedAt": [
      "Oracle"
    ]
  },
  {
    "id": 2023,
    "step": "Logical Thinking Problems",
    "subtopic": "Easy",
    "title": "Find Winner on a Tic Tac Toe Game",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Find+Winner+on+a+Tic+Tac+Toe+Game",
    "explanation": "Replay the moves, then check 3 rows, 3 columns and 2 diagonals.",
    "askedAt": [
      "Zoho"
    ]
  },
  {
    "id": 79,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Spiral Traversal of Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/spiral-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3Zv-s9UUrFM",
    "explanation": "Traverse top row, right col, bottom row, left col updating boundaries.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "ServiceNow",
      "Zoho",
      "Visa"
    ]
  },
  {
    "id": 78,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Rotate Matrix by 90 Degrees",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-image/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Z0R2u6gd3GU",
    "explanation": "Transpose matrix in-place, then reverse each row.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "IBM",
      "Qualcomm",
      "Zoho"
    ]
  },
  {
    "id": 2024,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Diagonal Traverse",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/diagonal-traverse/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Diagonal+Traverse",
    "explanation": "Cells on one diagonal share row + column; flip the direction on every other diagonal.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "Zoho"
    ]
  },
  {
    "id": 2025,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Valid Sudoku",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/valid-sudoku/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TjFXEUCMqI8",
    "explanation": "Check that no digit repeats in its row, its column, or its 3x3 box.",
    "askedAt": [
      "Oracle",
      "Zoho"
    ]
  },
  {
    "id": 2026,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Angle Between Hands of a Clock",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/angle-between-hands-of-a-clock/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Angle+Between+Hands+of+a+Clock",
    "explanation": "The minute hand moves 6 degrees a minute, the hour hand 0.5; take the smaller angle.",
    "askedAt": [
      "Zoho",
      "Siemens"
    ]
  },
  {
    "id": 2027,
    "step": "Logical Thinking Problems",
    "subtopic": "Medium",
    "title": "Minimum Moves to Equal Array Elements",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-moves-to-equal-array-elements/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Minimum+Moves+to+Equal+Array+Elements",
    "explanation": "Raising n - 1 elements by 1 is the same as lowering one element by 1.",
    "askedAt": [
      "Infosys"
    ]
  },
  {
    "id": 2028,
    "step": "Logical Thinking Problems",
    "subtopic": "Hard",
    "title": "Integer to English Words",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/integer-to-english-words/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Integer+to+English+Words",
    "explanation": "Read the number in groups of three digits and name each group, then add the scale word.",
    "askedAt": [
      "Oracle",
      "Cisco",
      "Zoho",
      "Infosys"
    ]
  },
  {
    "id": 1,
    "step": "Learn the Basics",
    "subtopic": "Things to Know",
    "title": "User Input / Output & Data Types",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/c-basic-data-types3128/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=EAR7De6Goz4",
    "explanation": "Master primitive data types (int, long, float, double, char, string) and standard I/O streams."
  },
  {
    "id": 2,
    "step": "Learn the Basics",
    "subtopic": "Things to Know",
    "title": "If Else Decision Making Statements",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/decision-making/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=EAR7De6Goz4",
    "explanation": "Branch execution paths based on evaluated Boolean logic expressions."
  },
  {
    "id": 3,
    "step": "Learn the Basics",
    "subtopic": "Things to Know",
    "title": "Switch Statement & Enums",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/java-switch-case-statement3529/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=EAR7De6Goz4",
    "explanation": "Multi-way jump table execution using switch-case structures."
  },
  {
    "id": 4,
    "step": "Learn the Basics",
    "subtopic": "Things to Know",
    "title": "For Loops & While Loops",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/n-th-tribonacci-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=EAR7De6Goz4",
    "explanation": "Iteration techniques, loop invariant conditions, and termination criteria."
  },
  {
    "id": 5,
    "step": "Learn the Basics",
    "subtopic": "Things to Know",
    "title": "Functions (Pass by Value & Reference)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/pass-by-reference-and-value/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=EAR7De6Goz4",
    "explanation": "Stack frames, memory addresses, value copying vs reference pointer passing."
  },
  {
    "id": 6,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 1: Rectangular Star Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-1",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Outer loop N rows, inner loop N stars."
  },
  {
    "id": 7,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 2: Right-Angled Triangle Star Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-2",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Inner loop prints i stars for row i."
  },
  {
    "id": 8,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 3: Right-Angled Number Pyramid",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-3",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Inner loop prints numbers 1 to i for row i."
  },
  {
    "id": 9,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 4: Right-Angled Number Pyramid - II",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-4",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Inner loop prints row number i, i times."
  },
  {
    "id": 10,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 5: Inverted Right Pyramid Star Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-5",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Inner loop prints N - i + 1 stars."
  },
  {
    "id": 11,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 6: Inverted Numbered Right Pyramid",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-6",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Inner loop prints numbers 1 to N - i + 1."
  },
  {
    "id": 12,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 7: Star Pyramid",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-7",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print N-i-1 spaces, 2i+1 stars, N-i-1 spaces."
  },
  {
    "id": 13,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 8: Inverted Star Pyramid",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-8",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print i spaces, 2(N-i)-1 stars, i spaces."
  },
  {
    "id": 14,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 9: Diamond Star Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-9",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Combine Star Pyramid and Inverted Star Pyramid."
  },
  {
    "id": 15,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 10: Half Diamond Star Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-10",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Combine right-angled triangle and inverted right pyramid."
  },
  {
    "id": 16,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 11: Binary Number Triangle Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-11",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Alternate starting digit 1 and 0 for each row."
  },
  {
    "id": 17,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 12: Number Crown Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-12",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print 1..i, 2*(N-i) spaces, then i..1 reversed."
  },
  {
    "id": 18,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 13: Increasing Number Triangle Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-13",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Continuous counter starting from 1 printed across rows."
  },
  {
    "id": 19,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 14: Increasing Letter Triangle Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-14",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print characters 'A' up to 'A' + i."
  },
  {
    "id": 20,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 15: Reverse Letter Triangle Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-15",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print characters 'A' up to 'A' + (N-i-1)."
  },
  {
    "id": 21,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 16: Alpha-Ramp Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-16",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print character 'A' + i for (i + 1) times."
  },
  {
    "id": 22,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 17: Alpha-Hill Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-17",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Palindromic character pyramid increasing then decreasing."
  },
  {
    "id": 23,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 18: Alpha-Triangle Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-18",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print characters backwards starting from 'E' - row index."
  },
  {
    "id": 24,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 19: Symmetric Void Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-19",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Upper half hollow diamond + inverted lower half."
  },
  {
    "id": 25,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 20: Butterfly Star Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-20",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Symmetric wing pattern of stars separated by spaces."
  },
  {
    "id": 26,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 21: Hollow Rectangle Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-21",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Print stars only on outer border (row/col edges)."
  },
  {
    "id": 27,
    "step": "Learn the Basics",
    "subtopic": "Build-up Logical Thinking",
    "title": "Pattern 22: The Number Pattern",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pattern-22",
    "youtubeUrl": "https://www.youtube.com/watch?v=tNm_NNSB3_w",
    "explanation": "Concentric square layers computed by N - min(top, left, bottom, right)."
  },
  {
    "id": 28,
    "step": "Learn the Basics",
    "subtopic": "Learn STL / Java Collections",
    "title": "C++ STL Vectors, Sets, Maps & Iterators",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/c-stl-set-1-vector/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+C%2B%2B+STL+Vectors%2C+Sets%2C+Maps+%26+Iterators",
    "explanation": "Master vector, set, map, priority_queue, stack, queue, unordered_map."
  },
  {
    "id": 29,
    "step": "Learn the Basics",
    "subtopic": "Basic Maths",
    "title": "Count Digits in a Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/count-total-digits-in-a-number/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Divide by 10 repeatedly or use floor(log10(N)) + 1."
  },
  {
    "id": 30,
    "step": "Learn the Basics",
    "subtopic": "Basic Maths",
    "title": "Reverse a Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-integer/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Extract last digit using N % 10, build rev = rev * 10 + digit."
  },
  {
    "id": 31,
    "step": "Learn the Basics",
    "subtopic": "Basic Maths",
    "title": "Check Palindrome Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Compare original integer with digit-reversed value."
  },
  {
    "id": 32,
    "step": "Learn the Basics",
    "subtopic": "Basic Maths",
    "title": "GCD or HCF of Two Numbers",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/gcd-of-two-numbers3459/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Euclidean algorithm: gcd(a, b) = gcd(b, a % b) until b == 0."
  },
  {
    "id": 33,
    "step": "Learn the Basics",
    "subtopic": "Basic Maths",
    "title": "Check for Armstrong Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/armstrong-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Sum of digits raised to digit count equals original number."
  },
  {
    "id": 34,
    "step": "Learn the Basics",
    "subtopic": "Basic Maths",
    "title": "Print All Divisors of a Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/all-divisors-of-a-number/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Iterate i up to sqrt(N). Add i and N/i when N % i == 0."
  },
  {
    "id": 35,
    "step": "Learn the Basics",
    "subtopic": "Basic Maths",
    "title": "Check for Prime Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/prime-number2314/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=1xNbjMdbjug",
    "explanation": "Verify if N has no factors between 2 and sqrt(N)."
  },
  {
    "id": 36,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Print Name N Times using Recursion",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/print-gfg-n-times/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Print+Name+N+Times+using+Recursion",
    "explanation": "Recurse passing counter until counter > N."
  },
  {
    "id": 37,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Print 1 to N Without Loop",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/print-1-to-n-without-using-loops-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Print+1+to+N+Without+Loop",
    "explanation": "Print i then recurse f(i+1, N)."
  },
  {
    "id": 38,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Print N to 1 Without Loop",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/print-n-to-1-without-loop/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Print+N+to+1+Without+Loop",
    "explanation": "Print N then recurse f(N-1)."
  },
  {
    "id": 39,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Sum of First N Natural Numbers",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/recursively-sum-n-numbers/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=69ZCDFy-OUo",
    "explanation": "Return N + sum(N-1) with base case N == 0."
  },
  {
    "id": 40,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Factorial of N Numbers",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/factorial5739/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=69ZCDFy-OUo",
    "explanation": "Return N * fact(N-1) with base case N <= 1."
  },
  {
    "id": 41,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Reverse an Array (Recursive)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=twuC1F6gLI8",
    "explanation": "Swap elements at left and right pointers, then recurse with l+1, r-1."
  },
  {
    "id": 42,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Check String Palindrome (Recursive)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/check-palindrome--141628/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=twuC1F6gLI8",
    "explanation": "Compare s[i] with s[n-i-1] up to n/2."
  },
  {
    "id": 43,
    "step": "Learn the Basics",
    "subtopic": "Basic Recursion",
    "title": "Fibonacci Number (Recursive)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/fibonacci-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=kvRjNm4rVBE",
    "explanation": "Return fib(n-1) + fib(n-2) with base cases 0 and 1."
  },
  {
    "id": 44,
    "step": "Learn the Basics",
    "subtopic": "Basic Hashing",
    "title": "Count Frequency of Array Elements",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/frequency-of-array-elements-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Frequency+of+Array+Elements",
    "explanation": "HashMap mapping element -> count."
  },
  {
    "id": 45,
    "step": "Learn the Basics",
    "subtopic": "Basic Hashing",
    "title": "Find Highest and Lowest Frequency Element",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/sum-of-highest-and-lowest-frequency",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Find+Highest+and+Lowest+Frequency+Element",
    "explanation": "Traverse map tracking elements with max and min frequencies."
  },
  {
    "id": 46,
    "step": "Learn Important Sorting Techniques",
    "subtopic": "Sorting-I",
    "title": "Selection Sort",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/selection-sort/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=HGk_ypEuS24",
    "explanation": "Find minimum element in unsorted array and swap with first element."
  },
  {
    "id": 47,
    "step": "Learn Important Sorting Techniques",
    "subtopic": "Sorting-I",
    "title": "Bubble Sort",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/bubble-sort/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=HGk_ypEuS24",
    "explanation": "Repeatedly swap adjacent out-of-order elements."
  },
  {
    "id": 48,
    "step": "Learn Important Sorting Techniques",
    "subtopic": "Sorting-I",
    "title": "Insertion Sort",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/insertion-sort/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=HGk_ypEuS24",
    "explanation": "Insert element into correct position in sorted left subsegment."
  },
  {
    "id": 51,
    "step": "Learn Important Sorting Techniques",
    "subtopic": "Sorting-II",
    "title": "Recursive Bubble Sort",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/bubble-sort/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Recursive+Bubble+Sort",
    "explanation": "Bubble largest element to end recursively."
  },
  {
    "id": 52,
    "step": "Learn Important Sorting Techniques",
    "subtopic": "Sorting-II",
    "title": "Recursive Insertion Sort",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/insertion-sort/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Recursive+Insertion+Sort",
    "explanation": "Insert last element of array into sorted sub-array recursively."
  },
  {
    "id": 49,
    "step": "Learn Important Sorting Techniques",
    "subtopic": "Sorting-II",
    "title": "Merge Sort",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/merge-sort/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=ogjf7ORKfd8",
    "explanation": "Divide into halves, sort recursively, and merge using 2 pointers."
  },
  {
    "id": 50,
    "step": "Learn Important Sorting Techniques",
    "subtopic": "Sorting-II",
    "title": "Quick Sort",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/quick-sort/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=WIrA4YexLRQ",
    "explanation": "Pick pivot, partition array around pivot, recurse on sub-arrays."
  },
  {
    "id": 81,
    "step": "Solve Problems on Arrays",
    "subtopic": "Core Array Patterns",
    "title": "Pascal's Triangle",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/pascals-triangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=bR7mQgwQ_o8",
    "explanation": "Element at (r, c) is (r-1) C (c-1). Generate row in O(N)."
  },
  {
    "id": 70,
    "step": "Solve Problems on Arrays",
    "subtopic": "Core Array Patterns",
    "title": "Kadane's Algorithm (Max Subarray Sum)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=AHZpyENo7k4",
    "explanation": "sum += num, max_sum = max(max_sum, sum). Reset sum = 0 if sum < 0."
  },
  {
    "id": 71,
    "step": "Solve Problems on Arrays",
    "subtopic": "Core Array Patterns",
    "title": "Print Subarray with Max Subarray Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=AHZpyENo7k4",
    "explanation": "Track start, end, and temp_start indices during Kadane's execution."
  },
  {
    "id": 74,
    "step": "Solve Problems on Arrays",
    "subtopic": "Core Array Patterns",
    "title": "Next Permutation",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/next-permutation/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JDOXKqF60RQ",
    "explanation": "Find breakpoint arr[i] < arr[i+1], swap with next larger from right, reverse suffix."
  },
  {
    "id": 77,
    "step": "Solve Problems on Arrays",
    "subtopic": "Core Array Patterns",
    "title": "Set Matrix Zeros",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/set-matrix-zeroes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=N0MgLvceX7M",
    "explanation": "Use first row and col as markers for O(1) extra space."
  },
  {
    "id": 82,
    "step": "Solve Problems on Arrays",
    "subtopic": "Core Array Patterns",
    "title": "Majority Element II (> N/3 times)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/majority-element-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=vwZj1K0e9U8",
    "explanation": "Extended Boyer-Moore with 2 candidates and 2 count variables."
  },
  {
    "id": 92,
    "step": "Solve Problems on Arrays",
    "subtopic": "Core Array Patterns",
    "title": "Maximum Product Subarray",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-product-subarray/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lXVy6YWFcRM",
    "explanation": "Track max_prod and min_prod at each index due to negative numbers."
  },
  {
    "id": 80,
    "step": "Solve Problems on Arrays",
    "subtopic": "Prefix Sum & Hashing",
    "title": "Count Subarrays with Given Sum K",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subarray-sum-equals-k/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xvNwoz-ufXA",
    "explanation": "HashMap tracking prefixSum frequencies."
  },
  {
    "id": 65,
    "step": "Solve Problems on Arrays",
    "subtopic": "Prefix Sum & Hashing",
    "title": "Longest Subarray with Sum K (Positives)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=frf7qxiN2qU",
    "explanation": "Two pointers sliding window tracking current sum."
  },
  {
    "id": 66,
    "step": "Solve Problems on Arrays",
    "subtopic": "Prefix Sum & Hashing",
    "title": "Longest Subarray with Sum K (Positives + Negatives)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=frf7qxiN2qU",
    "explanation": "HashMap storing prefixSum -> earliest index."
  },
  {
    "id": 85,
    "step": "Solve Problems on Arrays",
    "subtopic": "Prefix Sum & Hashing",
    "title": "Largest Subarray with 0 Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=xmguZ6GbatA",
    "explanation": "Prefix sum HashMap. Subarray between duplicate prefix sum indices has 0 sum."
  },
  {
    "id": 86,
    "step": "Solve Problems on Arrays",
    "subtopic": "Prefix Sum & Hashing",
    "title": "Count Subarrays with XOR as K",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=eZr-6p0B7ME",
    "explanation": "HashMap prefix XOR frequencies. Check if XR ^ K exists."
  },
  {
    "id": 76,
    "step": "Solve Problems on Arrays",
    "subtopic": "Prefix Sum & Hashing",
    "title": "Longest Consecutive Sequence in Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=oO5uLE7EUlM",
    "explanation": "HashSet lookup. For x where x-1 is missing, count x, x+1, x+2..."
  },
  {
    "id": 87,
    "step": "Solve Problems on Arrays",
    "subtopic": "Sorting & Merging",
    "title": "Merge Overlapping Subintervals",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/merge-intervals/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2JzRBPFYbKE",
    "explanation": "Sort by start time. Merge current with prev if curr.start <= prev.end."
  },
  {
    "id": 90,
    "step": "Solve Problems on Arrays",
    "subtopic": "Sorting & Merging",
    "title": "Count Inversions in Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=AseUmwVNaoY",
    "explanation": "Modified Merge Sort. Inversions += (mid - i + 1) during merge."
  },
  {
    "id": 91,
    "step": "Solve Problems on Arrays",
    "subtopic": "Sorting & Merging",
    "title": "Reverse Pairs",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-pairs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0e4bZaP3MDI",
    "explanation": "Merge Sort count step where arr[i] > 2 * arr[j]."
  },
  {
    "id": 2030,
    "step": "Strings",
    "subtopic": "Medium Strings",
    "title": "Count Substrings with Same First and Last Characters",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/count-substrings-with-same-first-and-last-characters3157/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Substrings+with+Same+First+and+Last+Characters",
    "explanation": "A letter seen k times gives k * (k + 1) / 2 substrings."
  },
  {
    "id": 2029,
    "step": "Strings",
    "subtopic": "Medium Strings",
    "title": "String to Integer (atoi)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/string-to-integer-atoi/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+String+to+Integer+%28atoi%29",
    "explanation": "Skip spaces, read the sign, build the number digit by digit and clamp on overflow."
  },
  {
    "id": 2031,
    "step": "Strings",
    "subtopic": "Medium Strings",
    "title": "Longest Palindromic Substring",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-palindromic-substring/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XYQecbcd6_c",
    "explanation": "Expand around every centre, once for odd and once for even length."
  },
  {
    "id": 2032,
    "step": "Strings",
    "subtopic": "Medium Strings",
    "title": "Sum of Beauty of All Substrings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Sum+of+Beauty+of+All+Substrings",
    "explanation": "Fix the start, extend the end, and keep a 26-size count to read max and min frequency."
  },
  {
    "id": 2033,
    "step": "Learn LinkedList",
    "subtopic": "Learn 1D LinkedList",
    "title": "Introduction & Traversal of a Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/linkedlist-traversal/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Introduction+%26+Traversal+of+a+Linked+List",
    "explanation": "Start at head and follow next until it is null."
  },
  {
    "id": 2034,
    "step": "Learn LinkedList",
    "subtopic": "Learn 1D LinkedList",
    "title": "Insert a Node in a Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=VaECK03Dz-g",
    "explanation": "Handle the empty list and the head separately; otherwise stop one node before the position."
  },
  {
    "id": 2035,
    "step": "Learn LinkedList",
    "subtopic": "Learn 1D LinkedList",
    "title": "Find the Length of a Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/count-nodes-of-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Find+the+Length+of+a+Linked+List",
    "explanation": "Count nodes while moving a pointer from head to null."
  },
  {
    "id": 2036,
    "step": "Learn LinkedList",
    "subtopic": "Learn 1D LinkedList",
    "title": "Search an Element in a Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/search-in-linked-list-1664434326/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Search+an+Element+in+a+Linked+List",
    "explanation": "Traverse and compare each node's value with the key."
  },
  {
    "id": 2037,
    "step": "Learn LinkedList",
    "subtopic": "Learn 1D LinkedList",
    "title": "Delete a Node in a Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=VaECK03Dz-g",
    "explanation": "Copy the next node's value into this node, then skip the next node."
  },
  {
    "id": 2038,
    "step": "Learn LinkedList",
    "subtopic": "Learn Doubly LinkedList",
    "title": "Introduction to Doubly LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/create-a-doubly-linked-list-from-a-given-array/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Introduction+to+Doubly+LinkedList",
    "explanation": "Each node stores prev and next; build it by linking both ways while scanning the array."
  },
  {
    "id": 2039,
    "step": "Learn LinkedList",
    "subtopic": "Learn Doubly LinkedList",
    "title": "Insert a Node in a Doubly LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/insert-a-node-in-doubly-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Insert+a+Node+in+a+Doubly+LinkedList",
    "explanation": "Four links change; set the new node's own pointers before touching its neighbours."
  },
  {
    "id": 2040,
    "step": "Learn LinkedList",
    "subtopic": "Learn Doubly LinkedList",
    "title": "Delete a Node in a Doubly LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/delete-node-in-doubly-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Delete+a+Node+in+a+Doubly+LinkedList",
    "explanation": "Connect prev and next to each other and watch for the head and tail cases."
  },
  {
    "id": 2041,
    "step": "Learn LinkedList",
    "subtopic": "Learn Doubly LinkedList",
    "title": "Reverse a Doubly LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Reverse+a+Doubly+LinkedList",
    "explanation": "Swap prev and next in every node; the last node becomes the head."
  },
  {
    "id": 125,
    "step": "Learn LinkedList",
    "subtopic": "Single LinkedList",
    "title": "Reverse a LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=D2vI2DNJGd8",
    "explanation": "Pointers prev = null, curr = head. Reverse pointers."
  },
  {
    "id": 126,
    "step": "Learn LinkedList",
    "subtopic": "Single LinkedList",
    "title": "Middle of LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7LjQ57RqgEc",
    "explanation": "Slow and fast pointers."
  },
  {
    "id": 127,
    "step": "Learn LinkedList",
    "subtopic": "Single LinkedList",
    "title": "Detect Cycle in LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=wiOo4DC5GGA",
    "explanation": "Floyd's Tortoise & Hare algorithm."
  },
  {
    "id": 2042,
    "step": "Learn LinkedList",
    "subtopic": "Single LinkedList",
    "title": "Palindrome Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lRY_G-u_8jk",
    "explanation": "Find the middle, reverse the second half, then compare both halves."
  },
  {
    "id": 2043,
    "step": "Learn LinkedList",
    "subtopic": "Single LinkedList",
    "title": "Merge Two Sorted Lists",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Xb4slcp1U38",
    "explanation": "Use a dummy node and always attach the smaller of the two heads."
  },
  {
    "id": 128,
    "step": "Learn LinkedList",
    "subtopic": "Single LinkedList",
    "title": "Find Cycle Starting Point",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2Kd0KKmmHFc",
    "explanation": "Reset slow to head upon collision, move 1 step each."
  },
  {
    "id": 129,
    "step": "Learn LinkedList",
    "subtopic": "Single LinkedList",
    "title": "Length of Loop in LinkedList",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/find-length-of-loop/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=I4g1qbkTPus",
    "explanation": "Count nodes inside collision loop."
  },
  {
    "id": 134,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Intersection Node of 2 LL",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0DYoPz2Tpt4",
    "explanation": "Two pointers switching heads upon null."
  },
  {
    "id": 130,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Odd Even LinkedList",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/odd-even-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qf6qp7GzD5Q",
    "explanation": "Separate odd and even pointer chains."
  },
  {
    "id": 131,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Remove Nth Node From End",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3kMKYQ2wNIU",
    "explanation": "Fast pointer N steps ahead."
  },
  {
    "id": 132,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Delete Middle Node",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ePpV-_pfOeI",
    "explanation": "Slow and fast pointers with prev."
  },
  {
    "id": 133,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Sort LinkedList",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sort-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=8ocB7a_c-Cc",
    "explanation": "Merge sort on linked list."
  },
  {
    "id": 2044,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Sort a Linked List of 0s, 1s and 2s",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=gRII7LhdJWc",
    "explanation": "Build three separate chains for 0, 1 and 2, then join them."
  },
  {
    "id": 2045,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Add 1 to a Number Represented by a Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/add-1-to-a-number-represented-as-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=aXQWhbvT3w0",
    "explanation": "Recurse to the last node, add 1 there and return the carry on the way back."
  },
  {
    "id": 2046,
    "step": "Learn LinkedList",
    "subtopic": "Medium LinkedList",
    "title": "Add Two Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/add-two-numbers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LBVsXSMOIk4",
    "explanation": "Add node by node with a carry; do not forget the final carry."
  },
  {
    "id": 2047,
    "step": "Learn LinkedList",
    "subtopic": "Doubly LinkedList Problems",
    "title": "Remove Duplicates from a Sorted Doubly LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/remove-duplicates-from-a-sorted-doubly-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=YJKVTnOJXSY",
    "explanation": "Skip the next node while it has the same value and fix the prev pointer."
  },
  {
    "id": 2048,
    "step": "Learn LinkedList",
    "subtopic": "Doubly LinkedList Problems",
    "title": "Find Pairs with Given Sum in a Doubly LinkedList",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/find-pairs-with-given-sum-in-doubly-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=YitR4dQsddE",
    "explanation": "One pointer at the start and one at the end, moving like in a sorted array."
  },
  {
    "id": 2049,
    "step": "Learn LinkedList",
    "subtopic": "Doubly LinkedList Problems",
    "title": "Delete All Occurrences of a Key in a Doubly LinkedList",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/delete-all-occurrences-of-a-given-key-in-a-doubly-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=Mh0NH_SD92k",
    "explanation": "Traverse, relink around every matching node, and update head when it matches."
  },
  {
    "id": 136,
    "step": "Learn LinkedList",
    "subtopic": "Advanced LinkedList",
    "title": "Rotate LinkedList",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=uT7YI7XbTY8",
    "explanation": "Make ring, cut at len - k % len."
  },
  {
    "id": 137,
    "step": "Learn LinkedList",
    "subtopic": "Advanced LinkedList",
    "title": "Flattening a LinkedList",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=ykelywHJWLg",
    "explanation": "Merge sort sub-lists via bottom pointer."
  },
  {
    "id": 138,
    "step": "Learn LinkedList",
    "subtopic": "Advanced LinkedList",
    "title": "Clone List with Random Pointers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q570bKdrnlw",
    "explanation": "Inline nodes -> assign random -> separate."
  },
  {
    "id": 135,
    "step": "Learn LinkedList",
    "subtopic": "Advanced LinkedList",
    "title": "Reverse Nodes in K-Group",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lIar1skcQYI",
    "explanation": "Reverse k nodes recursively if available."
  },
  {
    "id": 2050,
    "step": "Recursion & Backtracking",
    "subtopic": "Get a Strong Hold",
    "title": "Generate All Binary Strings",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/generate-all-binary-strings/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Generate+All+Binary+Strings",
    "explanation": "At each position place 0; place 1 only if the previous character is not 1."
  },
  {
    "id": 2051,
    "step": "Recursion & Backtracking",
    "subtopic": "Get a Strong Hold",
    "title": "Pow(x, n)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/powx-n/",
    "youtubeUrl": "https://www.youtube.com/watch?v=l0YC3876qxg",
    "explanation": "Halve the power: square x when n is even, take one x out when n is odd."
  },
  {
    "id": 2052,
    "step": "Recursion & Backtracking",
    "subtopic": "Get a Strong Hold",
    "title": "Count Good Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-good-numbers/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Good+Numbers",
    "explanation": "Even positions have 5 choices, odd positions 4; use fast power with modulo."
  },
  {
    "id": 2053,
    "step": "Recursion & Backtracking",
    "subtopic": "Get a Strong Hold",
    "title": "Sort a Stack using Recursion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/sort-a-stack/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Sort+a+Stack+using+Recursion",
    "explanation": "Pop the top, sort the rest, then insert the popped element in its place."
  },
  {
    "id": 2054,
    "step": "Recursion & Backtracking",
    "subtopic": "Get a Strong Hold",
    "title": "Reverse a Stack using Recursion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/reverse-a-stack/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Reverse+a+Stack+using+Recursion",
    "explanation": "Pop the top, reverse the rest, then insert the popped element at the bottom."
  },
  {
    "id": 139,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Generate Parentheses",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/generate-parentheses/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s9fokUqJ76A",
    "explanation": "Track open and close counts."
  },
  {
    "id": 140,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Subsets / Power Set",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subsets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=b7AYbpM5YrE",
    "explanation": "Pick/Not Pick recursive pattern."
  },
  {
    "id": 141,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Subsets II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subsets-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RIn3gOkbhQE",
    "explanation": "Skip duplicates at same depth."
  },
  {
    "id": 142,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Combination Sum I",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OyZFFqQtu98",
    "explanation": "Include/Exclude pattern."
  },
  {
    "id": 143,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Combination Sum II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=G1fRTGRxXU8",
    "explanation": "Sort and skip duplicates."
  },
  {
    "id": 2055,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Check if a Subsequence with Sum K Exists",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/check-if-there-exists-a-subsequence-with-sum-k/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Check+if+a+Subsequence+with+Sum+K+Exists",
    "explanation": "Pick / not pick, and stop as soon as one branch returns true."
  },
  {
    "id": 2056,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Count All Subsequences with Sum K",
    "difficulty": "Medium",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/count-all-subsequences-with-sum-k",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+All+Subsequences+with+Sum+K",
    "explanation": "Pick / not pick, adding the counts returned by both branches."
  },
  {
    "id": 2057,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Subset Sums",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/subset-sums2234/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=rYkfBRtMJr8",
    "explanation": "Pick / not pick and store the running sum at the end of every branch."
  },
  {
    "id": 2058,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Combination Sum III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum-iii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Combination+Sum+III",
    "explanation": "Choose from 1 to 9 without repeats and stop at k numbers."
  },
  {
    "id": 2059,
    "step": "Recursion & Backtracking",
    "subtopic": "Subsequences",
    "title": "Letter Combinations of a Phone Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0snEunUacZY",
    "explanation": "One recursion level per digit, one branch per letter on that key."
  },
  {
    "id": 146,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "M-Coloring Problem",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=wuVwUK25Rfc",
    "explanation": "Try colors 1..M checking neighbors."
  },
  {
    "id": 147,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "Rat in a Maze",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=bLGZhJlt4y0",
    "explanation": "4-direction grid traversal."
  },
  {
    "id": 148,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "Word Search I",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-search/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pfiQ_PS1g8E",
    "explanation": "DFS grid search with visited markers."
  },
  {
    "id": 149,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "Palindrome Partitioning",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-partitioning/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_H8V5hJUGd0",
    "explanation": "Partition string if prefix is palindrome."
  },
  {
    "id": 2060,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "Word Break",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/word-break/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Sx9NNgInc3A",
    "explanation": "Try every prefix that is in the dictionary and remember the indices that already failed."
  },
  {
    "id": 144,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "N-Queens",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/n-queens/",
    "youtubeUrl": "https://www.youtube.com/watch?v=i05Ju7AftcM",
    "explanation": "Place row by row with O(1) hash checks."
  },
  {
    "id": 145,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "Sudoku Solver",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/sudoku-solver/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FWAIf_EVUKE",
    "explanation": "Backtrack 1-9 digits in empty cells."
  },
  {
    "id": 2061,
    "step": "Recursion & Backtracking",
    "subtopic": "Hard Backtracking",
    "title": "Expression Add Operators",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/expression-add-operators/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Expression+Add+Operators",
    "explanation": "Track the running value and the last operand so that multiplication can undo it."
  },
  {
    "id": 150,
    "step": "Bit Manipulation",
    "subtopic": "Learn Bit Manipulation",
    "title": "Check if i-th Bit is Set",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/check-whether-k-th-bit-is-set-or-not-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Check+if+i-th+Bit+is+Set",
    "explanation": "Check (N & (1 << i)) != 0."
  },
  {
    "id": 151,
    "step": "Bit Manipulation",
    "subtopic": "Learn Bit Manipulation",
    "title": "Check if Power of 2",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-two/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Check+if+Power+of+2",
    "explanation": "N > 0 and (N & (N - 1)) == 0."
  },
  {
    "id": 152,
    "step": "Bit Manipulation",
    "subtopic": "Learn Bit Manipulation",
    "title": "Count Set Bits",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-1-bits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=5Km3utixwZs",
    "explanation": "n = n & (n-1) loop count."
  },
  {
    "id": 2062,
    "step": "Bit Manipulation",
    "subtopic": "Learn Bit Manipulation",
    "title": "Check if a Number is Odd or Even",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/odd-or-even3618/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Check+if+a+Number+is+Odd+or+Even",
    "explanation": "The last bit is 1 only for odd numbers."
  },
  {
    "id": 2063,
    "step": "Bit Manipulation",
    "subtopic": "Learn Bit Manipulation",
    "title": "Set the Rightmost Unset Bit",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/set-the-rightmost-unset-bit4436/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Set+the+Rightmost+Unset+Bit",
    "explanation": "n OR (n + 1) sets the lowest zero bit."
  },
  {
    "id": 2064,
    "step": "Bit Manipulation",
    "subtopic": "Learn Bit Manipulation",
    "title": "Swap Two Numbers without a Temp Variable",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/swap-two-numbers3844/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Swap+Two+Numbers+without+a+Temp+Variable",
    "explanation": "Three XOR steps: a ^= b, b ^= a, a ^= b."
  },
  {
    "id": 2065,
    "step": "Bit Manipulation",
    "subtopic": "Learn Bit Manipulation",
    "title": "Divide Two Integers without * / %",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/divide-two-integers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pBD4B1tzgVc",
    "explanation": "Subtract the largest divisor * 2^k that still fits, and add 2^k to the answer."
  },
  {
    "id": 153,
    "step": "Bit Manipulation",
    "subtopic": "Interview Problems",
    "title": "Min Bit Flips to Convert",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OOdrmcfZXd8",
    "explanation": "Count set bits of start ^ goal."
  },
  {
    "id": 2066,
    "step": "Bit Manipulation",
    "subtopic": "Interview Problems",
    "title": "XOR of Numbers in a Given Range",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/find-xor-of-numbers-from-l-to-r/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=WqGb7159h7Q",
    "explanation": "XOR of 1..n repeats every 4 numbers; combine XOR(r) with XOR(l - 1)."
  },
  {
    "id": 154,
    "step": "Bit Manipulation",
    "subtopic": "Interview Problems",
    "title": "Single Number III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-number-iii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UA5JnV1J2sI",
    "explanation": "Rightmost set bit partition into 2 groups."
  },
  {
    "id": 2067,
    "step": "Bit Manipulation",
    "subtopic": "Interview Problems",
    "title": "Power Set using Bits",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/subsets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LqKaUv1G3_I",
    "explanation": "Every number from 0 to 2^n - 1 is one subset; bit i says whether element i is in it."
  },
  {
    "id": 2068,
    "step": "Bit Manipulation",
    "subtopic": "Interview Problems",
    "title": "Single Number II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-number-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Single+Number+II",
    "explanation": "Count each bit across all numbers; what is left after % 3 belongs to the answer."
  },
  {
    "id": 2069,
    "step": "Bit Manipulation",
    "subtopic": "Advanced Maths",
    "title": "Prime Factorization using Sieve",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/prime-factorization/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=LT7XhVdeRyg",
    "explanation": "Store the smallest prime factor of every number, then keep dividing by it."
  },
  {
    "id": 2070,
    "step": "Bit Manipulation",
    "subtopic": "Advanced Maths",
    "title": "Count Primes up to N (Sieve of Eratosthenes)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-primes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=g5Fuxn_AvSk",
    "explanation": "Cross out the multiples of each prime, starting from p * p."
  },
  {
    "id": 155,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Valid Parentheses",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/valid-parentheses/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xwjS0iZhw4I",
    "explanation": "Stack pop and match brackets."
  },
  {
    "id": 2071,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Implement Stack using Arrays",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/implement-stack-using-array/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "Keep a top index; push moves it up, pop moves it down."
  },
  {
    "id": 2072,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Implement Queue using Arrays",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/implement-queue-using-array/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "Use a circular array with start, end and size."
  },
  {
    "id": 2073,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Implement Stack using Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/implement-stack-using-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "Push and pop at the head so both take constant time."
  },
  {
    "id": 2074,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Implement Queue using Linked List",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/implement-queue-using-linked-list/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "Push at the tail and pop at the head."
  },
  {
    "id": 2075,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Implement Stack using Queues",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/implement-stack-using-queues/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "After each push, rotate the queue so the new element comes to the front."
  },
  {
    "id": 2076,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Implement Queue using Stacks",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tqQ5fTamIN4",
    "explanation": "Refill the output stack from the input stack only when it is empty."
  },
  {
    "id": 2077,
    "step": "Stack and Queues",
    "subtopic": "Learning Stacks & Queues",
    "title": "Min Stack",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/min-stack/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NdDIaH91P0g",
    "explanation": "Store the minimum so far together with every element."
  },
  {
    "id": 2078,
    "step": "Stack and Queues",
    "subtopic": "Infix, Prefix & Postfix",
    "title": "Infix to Postfix Conversion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Infix+to+Postfix+Conversion",
    "explanation": "Operands go straight out; operators wait on a stack by precedence."
  },
  {
    "id": 2079,
    "step": "Stack and Queues",
    "subtopic": "Infix, Prefix & Postfix",
    "title": "Prefix to Infix Conversion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/prefix-to-infix-conversion/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Prefix+to+Infix+Conversion",
    "explanation": "Scan from right to left and combine two operands at every operator."
  },
  {
    "id": 2080,
    "step": "Stack and Queues",
    "subtopic": "Infix, Prefix & Postfix",
    "title": "Prefix to Postfix Conversion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/prefix-to-postfix-conversion/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Prefix+to+Postfix+Conversion",
    "explanation": "Scan from right to left; at an operator push a + b + op."
  },
  {
    "id": 2081,
    "step": "Stack and Queues",
    "subtopic": "Infix, Prefix & Postfix",
    "title": "Postfix to Prefix Conversion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/postfix-to-prefix-conversion/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Postfix+to+Prefix+Conversion",
    "explanation": "Scan from left to right; at an operator push op + a + b."
  },
  {
    "id": 2082,
    "step": "Stack and Queues",
    "subtopic": "Infix, Prefix & Postfix",
    "title": "Postfix to Infix Conversion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/postfix-to-infix-conversion/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Postfix+to+Infix+Conversion",
    "explanation": "Scan from left to right and wrap each combined pair in brackets."
  },
  {
    "id": 2083,
    "step": "Stack and Queues",
    "subtopic": "Infix, Prefix & Postfix",
    "title": "Infix to Prefix Conversion",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/infix-to-prefix-notation/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Infix+to+Prefix+Conversion",
    "explanation": "Reverse the string and swap brackets, convert to postfix, then reverse again."
  },
  {
    "id": 156,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Next Greater Element I",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/next-greater-element-i/",
    "youtubeUrl": "https://www.youtube.com/watch?v=e7XQLtOQM3I",
    "explanation": "Monotonic decreasing stack."
  },
  {
    "id": 2084,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Next Smaller Element",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/immediate-smaller-element1142/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Next+Smaller+Element",
    "explanation": "The same idea as next greater, but the stack keeps increasing values."
  },
  {
    "id": 157,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Next Greater Element II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/next-greater-element-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7PrncD7v9YQ",
    "explanation": "Circular array 2*N traversal."
  },
  {
    "id": 159,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Asteroid Collision",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/asteroid-collision/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_eYGqw_VDR4",
    "explanation": "Stack collision handling."
  },
  {
    "id": 2085,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Number of Greater Elements to the Right",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/number-of-nges-to-the-right/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Number+of+Greater+Elements+to+the+Right",
    "explanation": "For each query, count the larger values after that index."
  },
  {
    "id": 2086,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Sum of Subarray Minimums",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sum-of-subarray-minimums/",
    "youtubeUrl": "https://www.youtube.com/watch?v=v0e8p9JCgRc",
    "explanation": "Each element is the minimum in left * right subarrays; add its share once."
  },
  {
    "id": 2087,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Sum of Subarray Ranges",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/sum-of-subarray-ranges/",
    "youtubeUrl": "https://www.youtube.com/watch?v=gIrMptNPf5M",
    "explanation": "Total of subarray maximums minus total of subarray minimums."
  },
  {
    "id": 2088,
    "step": "Stack and Queues",
    "subtopic": "Monotonic Stack",
    "title": "Remove K Digits",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/remove-k-digits/",
    "youtubeUrl": "https://www.youtube.com/watch?v=jmbuRzYPGrg",
    "explanation": "Drop a digit whenever a smaller one follows, then strip leading zeros."
  },
  {
    "id": 2089,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "Online Stock Span",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/online-stock-span/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eay-zoSRkVc",
    "explanation": "Keep a stack of (price, span) and absorb the smaller prices."
  },
  {
    "id": 2090,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "The Celebrity Problem",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-celebrity/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cEadsbTeze4",
    "explanation": "One question always rules out one person; verify the last one left."
  },
  {
    "id": 2091,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "LRU Cache",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lru-cache/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7ABFKPK2hD4",
    "explanation": "Hash map plus doubly linked list; move a key to the front on every use."
  },
  {
    "id": 158,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "Trapping Rain Water",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/trapping-rain-water/",
    "youtubeUrl": "https://www.youtube.com/watch?v=1_5VuquLbXg",
    "explanation": "Two pointers min(leftMax, rightMax) - height."
  },
  {
    "id": 160,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "Largest Rectangle in Histogram",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Bzat9vgD0fs",
    "explanation": "Monotonic stack for NSE and PSE."
  },
  {
    "id": 2092,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "Maximal Rectangle",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/maximal-rectangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tOylVCugy9k",
    "explanation": "Turn every row into a histogram and solve the largest rectangle in it."
  },
  {
    "id": 2093,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "Sliding Window Maximum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/sliding-window-maximum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NwBvene4Imo",
    "explanation": "A deque of indices with decreasing values; the front is the maximum."
  },
  {
    "id": 2094,
    "step": "Stack and Queues",
    "subtopic": "Implementation Problems",
    "title": "LFU Cache",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/lfu-cache/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0PSB9y8ehbk",
    "explanation": "One linked list per frequency, plus the current minimum frequency."
  },
  {
    "id": 2095,
    "step": "Heaps",
    "subtopic": "Learning Heaps",
    "title": "Implement Min Heap",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/min-heap-implementation/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Implement+Min+Heap",
    "explanation": "Store the tree in an array; sift up on insert and sift down on extract."
  },
  {
    "id": 2096,
    "step": "Heaps",
    "subtopic": "Learning Heaps",
    "title": "Check if an Array Represents a Heap",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/does-array-represent-heap4345/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Check+if+an+Array+Represents+a+Heap",
    "explanation": "Compare every parent i with children 2i + 1 and 2i + 2."
  },
  {
    "id": 2097,
    "step": "Heaps",
    "subtopic": "Learning Heaps",
    "title": "Convert Min Heap to Max Heap",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/convert-min-heap-to-max-heap/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Convert+Min+Heap+to+Max+Heap",
    "explanation": "Heapify from the last parent back to the root."
  },
  {
    "id": 2098,
    "step": "Heaps",
    "subtopic": "Learning Heaps",
    "title": "Heap Sort",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/heap-sort/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Heap+Sort",
    "explanation": "Build a max heap, then swap the root with the end and shrink the heap."
  },
  {
    "id": 164,
    "step": "Heaps",
    "subtopic": "Kth Element & Sorting",
    "title": "Kth Largest Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XEmy13g1Qxc",
    "explanation": "Min-heap of size K."
  },
  {
    "id": 2099,
    "step": "Heaps",
    "subtopic": "Kth Element & Sorting",
    "title": "Kth Smallest Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Kth+Smallest+Element",
    "explanation": "Keep a max heap of size k; its top is the answer."
  },
  {
    "id": 2100,
    "step": "Heaps",
    "subtopic": "Kth Element & Sorting",
    "title": "Sort a K-Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/nearly-sorted-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Sort+a+K-Sorted+Array",
    "explanation": "A min heap of k + 1 elements always holds the next smallest value."
  },
  {
    "id": 2101,
    "step": "Heaps",
    "subtopic": "Kth Element & Sorting",
    "title": "Replace Elements by their Rank",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/replace-elements-by-its-rank-in-the-array/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Replace+Elements+by+their+Rank",
    "explanation": "Sort a copy and map each distinct value to its rank."
  },
  {
    "id": 2102,
    "step": "Heaps",
    "subtopic": "Kth Element & Sorting",
    "title": "Task Scheduler",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/task-scheduler/",
    "youtubeUrl": "https://www.youtube.com/watch?v=s8p8ukTyA2I",
    "explanation": "The most frequent task fixes the frame; the others fill the idle gaps."
  },
  {
    "id": 2103,
    "step": "Heaps",
    "subtopic": "Kth Element & Sorting",
    "title": "Hand of Straights",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/hand-of-straights/",
    "youtubeUrl": "https://www.youtube.com/watch?v=amnrMCVd2YI",
    "explanation": "Always start a group from the smallest card that is left."
  },
  {
    "id": 2104,
    "step": "Heaps",
    "subtopic": "Kth Element & Sorting",
    "title": "Merge K Sorted Lists",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q5a5OiGbT6Q",
    "explanation": "Heap of the k heads; pop the smallest and push its next node."
  },
  {
    "id": 2105,
    "step": "Heaps",
    "subtopic": "Priority Queue Problems",
    "title": "Kth Largest Element in a Stream",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    "youtubeUrl": "https://www.youtube.com/watch?v=hOjcdrqMoQ8",
    "explanation": "A min heap of size k; the top is always the kth largest."
  },
  {
    "id": 2106,
    "step": "Heaps",
    "subtopic": "Priority Queue Problems",
    "title": "Minimum Cost to Connect Ropes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Minimum+Cost+to+Connect+Ropes",
    "explanation": "Always join the two shortest ropes first."
  },
  {
    "id": 2107,
    "step": "Heaps",
    "subtopic": "Priority Queue Problems",
    "title": "Top K Frequent Elements",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/top-k-frequent-elements/",
    "youtubeUrl": "https://www.youtube.com/watch?v=YPTqKIgVk-k",
    "explanation": "Count first, then keep the k most frequent in a heap or in buckets."
  },
  {
    "id": 2108,
    "step": "Heaps",
    "subtopic": "Priority Queue Problems",
    "title": "Maximum Sum Combinations",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/maximum-sum-combination/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Maximum+Sum+Combinations",
    "explanation": "Sort both arrays and explore index pairs from the largest sum using a heap."
  },
  {
    "id": 2109,
    "step": "Heaps",
    "subtopic": "Priority Queue Problems",
    "title": "Design Twitter",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/design-twitter/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pNichitDD2E",
    "explanation": "Merge the latest tweets of all followed users with a heap ordered by time."
  },
  {
    "id": 165,
    "step": "Heaps",
    "subtopic": "Priority Queue Problems",
    "title": "Find Median from Data Stream",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/find-median-from-data-stream/",
    "youtubeUrl": "https://www.youtube.com/watch?v=itmhHWaHupI",
    "explanation": "Max-heap left + Min-heap right."
  },
  {
    "id": 166,
    "step": "Greedy Algorithms",
    "subtopic": "Easy Greedy",
    "title": "Assign Cookies",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/assign-cookies/",
    "youtubeUrl": "https://www.youtube.com/watch?v=DIX2p7vb9co",
    "explanation": "Sort factors and sizes."
  },
  {
    "id": 2110,
    "step": "Greedy Algorithms",
    "subtopic": "Easy Greedy",
    "title": "Fractional Knapsack",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=1ibsQrnuEEg",
    "explanation": "Take items by highest value per weight and split only the last one."
  },
  {
    "id": 2111,
    "step": "Greedy Algorithms",
    "subtopic": "Easy Greedy",
    "title": "Minimum Number of Coins",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/-minimum-number-of-coins4426/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Minimum+Number+of+Coins",
    "explanation": "Take the largest note that fits and repeat."
  },
  {
    "id": 2112,
    "step": "Greedy Algorithms",
    "subtopic": "Easy Greedy",
    "title": "Lemonade Change",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/lemonade-change/",
    "youtubeUrl": "https://www.youtube.com/watch?v=n_tmibEhO6Q",
    "explanation": "For a 20, give back 10 + 5 before giving three 5s."
  },
  {
    "id": 167,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "N Meetings in 1 Room",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/maximum-meetings-in-one-room/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=mKfhTotEguk",
    "explanation": "Sort by end time."
  },
  {
    "id": 2113,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Valid Parenthesis String",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/valid-parenthesis-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cHT6sG_hUZI",
    "explanation": "Track the lowest and highest possible number of open brackets."
  },
  {
    "id": 2114,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Jump Game",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tZAa_jJ3SwQ",
    "explanation": "Track the farthest reachable index; fail if you stand beyond it."
  },
  {
    "id": 2115,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Jump Game II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7SBVnw7GSTk",
    "explanation": "Count a jump each time the current range ends."
  },
  {
    "id": 2116,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Minimum Number of Platforms",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=AsGzwR_FWok",
    "explanation": "Sort arrivals and departures separately and sweep through both."
  },
  {
    "id": 2117,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Job Sequencing Problem",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=QbwltemZbRg",
    "explanation": "Highest profit first, placed in the latest free slot before its deadline."
  },
  {
    "id": 2118,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Shortest Job First",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/shortest-job-first/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=3-QbX1iDbXs",
    "explanation": "Sort by burst time; every job waits for all the earlier ones."
  },
  {
    "id": 2119,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Page Faults in LRU",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/page-faults-in-lru5603/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Page+Faults+in+LRU",
    "explanation": "Simulate the cache and count the misses."
  },
  {
    "id": 2120,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Insert Interval",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/insert-interval/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xxRE-46OCC8",
    "explanation": "Copy the ones before, merge the overlapping ones, copy the ones after."
  },
  {
    "id": 2121,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Non-overlapping Intervals",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/non-overlapping-intervals/",
    "youtubeUrl": "https://www.youtube.com/watch?v=HDHQ8lAWakY",
    "explanation": "Sort by end time and keep an interval only if it starts after the last kept end."
  },
  {
    "id": 2122,
    "step": "Greedy Algorithms",
    "subtopic": "Intervals, Jumps & Scheduling",
    "title": "Candy",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/candy/",
    "youtubeUrl": "https://www.youtube.com/watch?v=IIqVFvKE6RY",
    "explanation": "One pass from the left, one from the right, and take the larger value."
  },
  {
    "id": 168,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Preorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RlUu72JrOCQ",
    "explanation": "Root -> Left -> Right."
  },
  {
    "id": 169,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Inorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lxTGsVXjwvM",
    "explanation": "Left -> Root -> Right."
  },
  {
    "id": 170,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Postorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2YBhNLodD8Q",
    "explanation": "Left -> Right -> Root."
  },
  {
    "id": 2124,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Iterative Preorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=RlUu72JrOCQ",
    "explanation": "Stack: visit the node, push right first, then left."
  },
  {
    "id": 2125,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Iterative Inorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lxTGsVXjwvM",
    "explanation": "Go left as far as possible, pop, visit, then go right."
  },
  {
    "id": 2126,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Iterative Postorder Traversal",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2YBhNLodD8Q",
    "explanation": "Take root-right-left order with a stack and reverse it."
  },
  {
    "id": 171,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Level Order Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=EoAsWbO7sqg",
    "explanation": "BFS using Queue."
  },
  {
    "id": 2123,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Preorder, Inorder & Postorder in One Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/pre,-post,-inorder-in-one-traversal",
    "youtubeUrl": "https://www.youtube.com/watch?v=ySp2epYvgTE",
    "explanation": "Push (node, state) on one stack; the state decides which list gets the node."
  },
  {
    "id": 2127,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Morris Inorder Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=80Zug6D1_r4",
    "explanation": "Make a temporary thread from the inorder predecessor; no stack needed."
  },
  {
    "id": 2128,
    "step": "Binary Trees",
    "subtopic": "Traversals",
    "title": "Morris Preorder Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=80Zug6D1_r4",
    "explanation": "The same threads as Morris inorder, but visit before going left."
  },
  {
    "id": 172,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Max Depth of Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eD3tmO66aBA",
    "explanation": "1 + max(leftDepth, rightDepth)."
  },
  {
    "id": 173,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Diameter of Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Rezetez59Nk",
    "explanation": "max(leftHeight + rightHeight)."
  },
  {
    "id": 2129,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Balanced Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/balanced-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Yt50Jfbd8Po",
    "explanation": "Return the height, or -1 as soon as a subtree is unbalanced."
  },
  {
    "id": 2130,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Same Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/same-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BhuvF_-PWS0",
    "explanation": "Compare both roots, then both left sides, then both right sides."
  },
  {
    "id": 2131,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Symmetric Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/symmetric-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nKggNAiEpBE",
    "explanation": "Compare left's left with right's right, and left's right with right's left."
  },
  {
    "id": 2132,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Zigzag Level Order Traversal",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3OXWEdlIGl4",
    "explanation": "Normal level order, but fill every other level from the opposite side."
  },
  {
    "id": 2133,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Boundary Traversal of Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=0ca1nvR0be4",
    "explanation": "Left boundary, then the leaves, then the right boundary in reverse."
  },
  {
    "id": 2134,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Top View of Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=Et9OCDNvJ78",
    "explanation": "BFS with a column number; keep the first node seen in each column."
  },
  {
    "id": 2135,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Bottom View of Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=0FtVY6I4pB8",
    "explanation": "BFS with a column number; keep the last node seen in each column."
  },
  {
    "id": 2136,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Right / Left View of Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KV4mRzTjlAk",
    "explanation": "Visit the right child first and take the first node at each new depth."
  },
  {
    "id": 2137,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Vertical Order Traversal",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=q_a6lpbKJdw",
    "explanation": "Group nodes by column, then by row, then by value."
  },
  {
    "id": 2138,
    "step": "Binary Trees",
    "subtopic": "Properties & Views",
    "title": "Binary Tree Maximum Path Sum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WszrfSwMz58",
    "explanation": "Ignore negative branches; the best path bends at some node."
  },
  {
    "id": 2139,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Requirements to Construct a Unique Binary Tree",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/requirements-needed-to-construct-a-unique-bt",
    "youtubeUrl": "https://www.youtube.com/watch?v=9GMECGQgWrQ",
    "explanation": "Inorder plus either preorder or postorder is needed."
  },
  {
    "id": 174,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Lowest Common Ancestor",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_-QHfMDde90",
    "explanation": "Recursive left and right search."
  },
  {
    "id": 2140,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Root to Leaf Paths",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/root-to-leaf-paths/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=fmflMqVOC7k",
    "explanation": "DFS with the current path; remove the node when you come back."
  },
  {
    "id": 2141,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Maximum Width of Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-width-of-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZbybYvcVLks",
    "explanation": "Index nodes like a heap; width is last - first + 1."
  },
  {
    "id": 2142,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Children Sum Property",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/children-sum-parent/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=fnmisPM6cVo",
    "explanation": "Compare each node with the sum of its children."
  },
  {
    "id": 2143,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "All Nodes at Distance K",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=i9ORlEy6EsI",
    "explanation": "Store parents, then run BFS outwards from the target."
  },
  {
    "id": 2144,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Minimum Time to Burn a Binary Tree",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2r5wLmQfD6g",
    "explanation": "BFS from the start node over left, right and parent; count the levels."
  },
  {
    "id": 2145,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Count Complete Tree Nodes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-complete-tree-nodes/",
    "youtubeUrl": "https://www.youtube.com/watch?v=u-yWemKGWO0",
    "explanation": "If left height equals right height, the size is 2^h - 1; otherwise recurse."
  },
  {
    "id": 2146,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Construct Tree from Preorder and Inorder",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=aZNaLrVebKQ",
    "explanation": "The first preorder value is the root; its inorder position splits the tree."
  },
  {
    "id": 2147,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Construct Tree from Inorder and Postorder",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=LgLRTaEMRVc",
    "explanation": "The last postorder value is the root; build the two sides from the split."
  },
  {
    "id": 2148,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Flatten Binary Tree to Linked List",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    "youtubeUrl": "https://www.youtube.com/watch?v=sWf7k1x9XR4",
    "explanation": "Process right, left, root, and always point right to the previous node."
  },
  {
    "id": 2149,
    "step": "Binary Trees",
    "subtopic": "Paths & Construction",
    "title": "Serialize and Deserialize Binary Tree",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-YbXySKJsX8",
    "explanation": "Write level order with a marker for null and read it back with a queue."
  },
  {
    "id": 175,
    "step": "Binary Search Trees",
    "subtopic": "Concepts",
    "title": "Search in BST",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-a-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KcNt6v_56cc",
    "explanation": "Binary search property in tree."
  },
  {
    "id": 2150,
    "step": "Binary Search Trees",
    "subtopic": "Concepts",
    "title": "Find Minimum in a BST",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/minimum-element-in-bst/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Find+Minimum+in+a+BST",
    "explanation": "Keep going left; the last node is the minimum."
  },
  {
    "id": 2151,
    "step": "Binary Search Trees",
    "subtopic": "Concepts",
    "title": "Floor and Ceil in a BST",
    "difficulty": "Easy",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/floor-and-ceil-in-a-bst",
    "youtubeUrl": "https://www.youtube.com/watch?v=xm_W1ub-K-w",
    "explanation": "Save a candidate each time you turn, then keep searching."
  },
  {
    "id": 2152,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Two Sum in a BST",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ssL3sHwPeb4",
    "explanation": "Walk inorder from both ends, like two pointers on a sorted array."
  },
  {
    "id": 176,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Validate BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/validate-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=f-sj7I5oXEI",
    "explanation": "Validate range [minVal, maxVal]."
  },
  {
    "id": 2153,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Insert into a BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FiFiNvM29ps",
    "explanation": "Go left or right by value until you find an empty spot."
  },
  {
    "id": 2154,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Delete a Node in a BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-node-in-a-bst/",
    "youtubeUrl": "https://www.youtube.com/watch?v=kouxiP_H5WE",
    "explanation": "With two children, attach the right part to the largest node on the left."
  },
  {
    "id": 2155,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Kth Smallest Element in a BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9TJYWh0adfk",
    "explanation": "Inorder traversal is sorted; stop at the kth node."
  },
  {
    "id": 2156,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "LCA in a BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cX_kPV_foZc",
    "explanation": "The first node whose value lies between p and q."
  },
  {
    "id": 2157,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Construct BST from Preorder",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UmJT3j26t1I",
    "explanation": "Pass an upper bound down and place each value where it fits."
  },
  {
    "id": 2158,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Inorder Successor in a BST",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/inorder-successor-in-bst/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=SXKAD2svfmI",
    "explanation": "Remember the node whenever you go left."
  },
  {
    "id": 2159,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "BST Iterator",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "youtubeUrl": "https://www.youtube.com/watch?v=D2jMcmxU4bs",
    "explanation": "A stack that always holds the path to the next smallest node."
  },
  {
    "id": 2160,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Recover a BST with Two Swapped Nodes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/recover-binary-search-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZWGW7FminDM",
    "explanation": "In inorder order, find the places where the sequence drops."
  },
  {
    "id": 2161,
    "step": "Binary Search Trees",
    "subtopic": "Practice Problems",
    "title": "Largest BST in a Binary Tree",
    "difficulty": "Hard",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/largest-bst/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=X0oXMdtUDwo",
    "explanation": "Return size, min and max from each subtree and combine them."
  },
  {
    "id": 2162,
    "step": "Graphs",
    "subtopic": "Learning & Traversals",
    "title": "Graph Representation (Adjacency List)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Graph+Representation+%28Adjacency+List%29",
    "explanation": "One list of neighbours per node."
  },
  {
    "id": 2163,
    "step": "Graphs",
    "subtopic": "Learning & Traversals",
    "title": "BFS of a Graph",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=Qzf1a--rhp8",
    "explanation": "Queue plus a visited array; mark when pushing."
  },
  {
    "id": 2164,
    "step": "Graphs",
    "subtopic": "Learning & Traversals",
    "title": "DFS of a Graph",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=Qzf1a--rhp8",
    "explanation": "Visit, mark, then recurse into every unvisited neighbour."
  },
  {
    "id": 2165,
    "step": "Graphs",
    "subtopic": "Learning & Traversals",
    "title": "Number of Provinces",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-provinces/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ACzkVtewUYA",
    "explanation": "The number of times you must start a new traversal."
  },
  {
    "id": 2166,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Flood Fill",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/flood-fill/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Flood+Fill",
    "explanation": "Spread from the start pixel to equal-coloured neighbours."
  },
  {
    "id": 177,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Number of Islands",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands/",
    "youtubeUrl": "https://www.youtube.com/watch?v=muncqlKJrH0",
    "explanation": "Grid BFS/DFS traversal."
  },
  {
    "id": 2167,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Rotting Oranges",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/rotting-oranges/",
    "youtubeUrl": "https://www.youtube.com/watch?v=yf3oUhkvqA0",
    "explanation": "Start BFS from all rotten oranges together; the levels are minutes."
  },
  {
    "id": 2168,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Detect Cycle in an Undirected Graph",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=zQ3zgFypzX4",
    "explanation": "A visited neighbour that is not your parent means a cycle."
  },
  {
    "id": 2169,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "01 Matrix (Nearest Zero)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/01-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=edXdVwkYHF8",
    "explanation": "Start BFS from every 0 at the same time."
  },
  {
    "id": 2170,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Surrounded Regions",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/surrounded-regions/",
    "youtubeUrl": "https://www.youtube.com/watch?v=BtdgAys4yMk",
    "explanation": "Save the regions that touch the border and flip the rest."
  },
  {
    "id": 2171,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Number of Enclaves",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-enclaves/",
    "youtubeUrl": "https://www.youtube.com/watch?v=rxKcepXQgU4",
    "explanation": "Remove the land connected to the border and count what is left."
  },
  {
    "id": 2172,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Number of Distinct Islands",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/number-of-distinct-islands/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Number+of+Distinct+Islands",
    "explanation": "Store each island's shape relative to its first cell."
  },
  {
    "id": 2173,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Bipartite Graph",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/is-graph-bipartite/",
    "youtubeUrl": "https://www.youtube.com/watch?v=KG5YFfR0j8A",
    "explanation": "Two-colour the graph; a neighbour with the same colour breaks it."
  },
  {
    "id": 2174,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Detect Cycle in a Directed Graph",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=uzVUw90ZFIg",
    "explanation": "Look for a node that is still on the current DFS path."
  },
  {
    "id": 2175,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Word Ladder",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-ladder/",
    "youtubeUrl": "https://www.youtube.com/watch?v=tRPda0rcf8E",
    "explanation": "BFS over words, changing one letter at a time."
  },
  {
    "id": 2176,
    "step": "Graphs",
    "subtopic": "BFS & DFS",
    "title": "Word Ladder II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/word-ladder-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=AD4SFl7tu7I",
    "explanation": "BFS for the levels, then backtrack to rebuild all shortest paths."
  },
  {
    "id": 2177,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Topological Sort (DFS & Kahn's Algorithm)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/topological-sort/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=5lZ0iJMrUMk",
    "explanation": "Repeatedly remove nodes with indegree 0."
  },
  {
    "id": 2178,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Course Schedule",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WAOfKpxYHR8",
    "explanation": "Possible only if the topological order contains every course."
  },
  {
    "id": 2179,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Course Schedule II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WAOfKpxYHR8",
    "explanation": "Return the topological order itself."
  },
  {
    "id": 2180,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Find Eventual Safe States",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-eventual-safe-states/",
    "youtubeUrl": "https://www.youtube.com/watch?v=2gtg3VsDGyc",
    "explanation": "Reverse the edges and run Kahn's algorithm from terminal nodes."
  },
  {
    "id": 2181,
    "step": "Graphs",
    "subtopic": "Topological Sort",
    "title": "Alien Dictionary",
    "difficulty": "Hard",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/alien-dictionary/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=U3N_je7tWAs",
    "explanation": "The first differing letter of neighbouring words gives one edge."
  },
  {
    "id": 178,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Dijkstra's Algorithm",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/network-delay-time/",
    "youtubeUrl": "https://www.youtube.com/watch?v=rp1SMw7HSO8",
    "explanation": "Min-heap edge relaxation."
  },
  {
    "id": 2182,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Shortest Path in an Undirected Graph (Unit Weights)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=C4gxoTaI71U",
    "explanation": "Plain BFS gives the distance level by level."
  },
  {
    "id": 2183,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Shortest Path in a DAG",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/shortest-path-in-directed-acyclic-graph/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZUFQfFaU-8U",
    "explanation": "Relax the edges in topological order."
  },
  {
    "id": 2184,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Print Shortest Path (Weighted)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/shortest-path-in-weighted-undirected-graph/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Print+Shortest+Path+%28Weighted%29",
    "explanation": "Dijkstra with a parent array to rebuild the path."
  },
  {
    "id": 2185,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Shortest Path in a Binary Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=U5Mw4eyUmw4",
    "explanation": "BFS in 8 directions from the top-left cell."
  },
  {
    "id": 2186,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Path with Minimum Effort",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/path-with-minimum-effort/",
    "youtubeUrl": "https://www.youtube.com/watch?v=0ytpZyiZFhA",
    "explanation": "Dijkstra where the cost is the largest step on the path."
  },
  {
    "id": 2187,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Cheapest Flights within K Stops",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9XybHVqTHcQ",
    "explanation": "Go level by level on stops, not on price."
  },
  {
    "id": 2188,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Minimum Multiplications to Reach End",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/minimum-multiplications-to-reach-end/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=_BvEJ3VIDWw",
    "explanation": "Every value mod 100000 is a node; BFS over multiplications."
  },
  {
    "id": 2189,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Number of Ways to Arrive at Destination",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_-0mx0SmYxA",
    "explanation": "Dijkstra that also adds up the number of equal shortest paths."
  },
  {
    "id": 2190,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Bellman-Ford Algorithm",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=0vVofAhAYjc",
    "explanation": "Relax all edges V - 1 times; one more improvement means a negative cycle."
  },
  {
    "id": 2191,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "Floyd-Warshall Algorithm",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=YbY8cVwWAvw",
    "explanation": "Try every node as the middle point between every pair."
  },
  {
    "id": 2192,
    "step": "Graphs",
    "subtopic": "Shortest Path",
    "title": "City with the Smallest Number of Neighbours",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9XybHVqTHcQ",
    "explanation": "All-pairs distances, then count the cities within the threshold."
  },
  {
    "id": 2193,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Minimum Spanning Tree (Prim's & Kruskal's)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=mJcZjjKzeqk",
    "explanation": "Prim grows one tree with a heap; Kruskal adds the cheapest safe edges."
  },
  {
    "id": 2194,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Disjoint Set (Union Find)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/disjoint-set-union-find/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=aBxjDBC4M1U",
    "explanation": "Union by size with path compression."
  },
  {
    "id": 2195,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Network Connected Operations",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-operations-to-make-network-connected/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FYrl7iz9_ZU",
    "explanation": "Spare cables must be at least components - 1."
  },
  {
    "id": 2196,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Most Stones Removed",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/",
    "youtubeUrl": "https://www.youtube.com/watch?v=OwMNX8SPavM",
    "explanation": "Join rows and columns; answer is stones - components."
  },
  {
    "id": 2197,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Accounts Merge",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/accounts-merge/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FMwpt_aQOGw",
    "explanation": "Union accounts that share an email."
  },
  {
    "id": 2198,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Number of Islands II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Rn6B-Q4SNyA",
    "explanation": "Add land one at a time and union it with its neighbours."
  },
  {
    "id": 2199,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Making a Large Island",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/making-a-large-island/",
    "youtubeUrl": "https://www.youtube.com/watch?v=lgiz0Oup6gM",
    "explanation": "Store component sizes, then test every 0 with its neighbouring components."
  },
  {
    "id": 2200,
    "step": "Graphs",
    "subtopic": "MST & Disjoint Set",
    "title": "Swim in Rising Water",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/swim-in-rising-water/",
    "youtubeUrl": "https://www.youtube.com/watch?v=amvrKlMLuGY",
    "explanation": "Dijkstra where the cost is the highest cell so far."
  },
  {
    "id": 2201,
    "step": "Graphs",
    "subtopic": "Other Algorithms",
    "title": "Bridges in a Graph",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/critical-connections-in-a-network/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qrAub5z8FeA",
    "explanation": "An edge is a bridge if the child cannot reach any earlier node."
  },
  {
    "id": 2202,
    "step": "Graphs",
    "subtopic": "Other Algorithms",
    "title": "Articulation Point",
    "difficulty": "Hard",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/articulation-point2616/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=j1QDfU21iZk",
    "explanation": "Compare insertion time with the lowest reachable time of each child."
  },
  {
    "id": 2203,
    "step": "Graphs",
    "subtopic": "Other Algorithms",
    "title": "Kosaraju's Algorithm",
    "difficulty": "Hard",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=V8qIqJxCioo",
    "explanation": "Order by finish time, reverse the edges, then DFS again."
  },
  {
    "id": 179,
    "step": "Dynamic Programming",
    "subtopic": "1D DP",
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/climbing-stairs/",
    "youtubeUrl": "https://www.youtube.com/watch?v=mLfjzJsN8us",
    "explanation": "Fibonacci DP transition."
  },
  {
    "id": 2204,
    "step": "Dynamic Programming",
    "subtopic": "1D DP",
    "title": "Frog Jump",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/geek-jump/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=EgG3jsGoPvQ",
    "explanation": "Cheapest way to reach a stair from one or two stairs below."
  },
  {
    "id": 2205,
    "step": "Dynamic Programming",
    "subtopic": "1D DP",
    "title": "Frog Jump with K Distances",
    "difficulty": "Medium",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/frog-jump-with-k-distances",
    "youtubeUrl": "https://www.youtube.com/watch?v=Kmh3rhyEtB8",
    "explanation": "The same as frog jump, but look back up to k stairs."
  },
  {
    "id": 2206,
    "step": "Dynamic Programming",
    "subtopic": "1D DP",
    "title": "House Robber",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber/",
    "youtubeUrl": "https://www.youtube.com/watch?v=GrMBfJNk_NY",
    "explanation": "Take this one plus the best up to i - 2, or skip it."
  },
  {
    "id": 2207,
    "step": "Dynamic Programming",
    "subtopic": "1D DP",
    "title": "House Robber II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3WaxQMELSkw",
    "explanation": "Solve twice: without the first house and without the last one."
  },
  {
    "id": 180,
    "step": "Dynamic Programming",
    "subtopic": "2D Grid DP",
    "title": "Unique Paths",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-paths/",
    "youtubeUrl": "https://www.youtube.com/watch?v=sdE0A2Oxofw",
    "explanation": "dp[i][j] = dp[i-1][j] + dp[i][j-1]."
  },
  {
    "id": 2208,
    "step": "Dynamic Programming",
    "subtopic": "2D Grid DP",
    "title": "Ninja's Training",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/geeks-training/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=AE39gJYuRog",
    "explanation": "State: day and the last activity done."
  },
  {
    "id": 2209,
    "step": "Dynamic Programming",
    "subtopic": "2D Grid DP",
    "title": "Unique Paths II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/unique-paths-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TmhpgXScLyY",
    "explanation": "The same as unique paths, but an obstacle contributes 0."
  },
  {
    "id": 2210,
    "step": "Dynamic Programming",
    "subtopic": "2D Grid DP",
    "title": "Minimum Path Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_rgTlyky1uQ",
    "explanation": "Cell value plus the smaller of top and left."
  },
  {
    "id": 2211,
    "step": "Dynamic Programming",
    "subtopic": "2D Grid DP",
    "title": "Triangle",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/triangle/",
    "youtubeUrl": "https://www.youtube.com/watch?v=SrP-PiLSYC0",
    "explanation": "Work from the bottom row up."
  },
  {
    "id": 2212,
    "step": "Dynamic Programming",
    "subtopic": "2D Grid DP",
    "title": "Minimum Falling Path Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-falling-path-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_rgTlyky1uQ",
    "explanation": "Take the best of the three cells above."
  },
  {
    "id": 2213,
    "step": "Dynamic Programming",
    "subtopic": "2D Grid DP",
    "title": "Cherry Pickup II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/cherry-pickup-ii/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Cherry+Pickup+II",
    "explanation": "Move both robots together: state is row, column 1 and column 2."
  },
  {
    "id": 181,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "0/1 Knapsack",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=GqOmJHQZivw",
    "explanation": "Pick/Not Pick weight capacity DP."
  },
  {
    "id": 2214,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Subset Sum Equal to Target",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=rYkfBRtMJr8",
    "explanation": "Can index i and sum s be reached by pick or not pick?"
  },
  {
    "id": 2215,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Partition Equal Subset Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7win3dcgo3k",
    "explanation": "Subset sum with target = total / 2."
  },
  {
    "id": 2216,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Count Subsets with Sum K",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZHyb-A2Mte4",
    "explanation": "Add the ways of picking and not picking."
  },
  {
    "id": 2217,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Count Partitions with Given Difference",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/partitions-with-given-difference/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=zoilQD1kYSg",
    "explanation": "Reduces to counting subsets with sum (total - d) / 2."
  },
  {
    "id": 2218,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Coin Change",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/coin-change/",
    "youtubeUrl": "https://www.youtube.com/watch?v=myPeWb3Y68A",
    "explanation": "Fewest coins for each amount; a coin can be reused."
  },
  {
    "id": 2219,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Target Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/target-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=b3GD8263-PQ",
    "explanation": "The same as counting partitions with a given difference."
  },
  {
    "id": 2220,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Coin Change II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/coin-change-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=HgyouUi11zk",
    "explanation": "Count combinations: loop over coins outside, amounts inside."
  },
  {
    "id": 2221,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Unbounded Knapsack",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=OgvOZ6OrJoY",
    "explanation": "After picking an item, stay on the same item."
  },
  {
    "id": 2222,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Rod Cutting",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/rod-cutting0840/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=mO8XpGoJwuo",
    "explanation": "Unbounded knapsack where the piece length is the weight."
  },
  {
    "id": 2223,
    "step": "Dynamic Programming",
    "subtopic": "Subsequences DP",
    "title": "Partition with Minimum Absolute Difference",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/",
    "youtubeUrl": "https://www.youtube.com/watch?v=GS_OqZb2CWc",
    "explanation": "Find which subset sums are reachable and pick the closest to half."
  },
  {
    "id": 182,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Longest Common Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-common-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-zI4mrF2Pb4",
    "explanation": "2D DP string index matching."
  },
  {
    "id": 183,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Edit Distance",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/edit-distance/",
    "youtubeUrl": "https://www.youtube.com/watch?v=fJaKO8FbDdo",
    "explanation": "1 + min(insert, delete, replace)."
  },
  {
    "id": 2224,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Longest Common Substring",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/longest-common-substring1452/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=_wP9mWNPL5w",
    "explanation": "On a mismatch the length goes back to 0."
  },
  {
    "id": 2225,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Longest Palindromic Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-palindromic-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6i_T5kkfv4A",
    "explanation": "LCS of the string and its reverse."
  },
  {
    "id": 2226,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Delete Operation for Two Strings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/delete-operation-for-two-strings/",
    "youtubeUrl": "https://www.youtube.com/watch?v=yMnH0jrir0Q",
    "explanation": "Keep the LCS; delete everything else."
  },
  {
    "id": 2227,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Minimum Insertions to Make a String Palindrome",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xPBLEj41rFU",
    "explanation": "Length minus the longest palindromic subsequence."
  },
  {
    "id": 2228,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Shortest Common Supersequence",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-common-supersequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xElxAuBcvsU",
    "explanation": "Walk back through the LCS table, writing the shared letters once."
  },
  {
    "id": 2229,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Distinct Subsequences",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/distinct-subsequences/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nVG7eTiD2bY",
    "explanation": "On a match, add the ways of using it and of skipping it."
  },
  {
    "id": 2230,
    "step": "Dynamic Programming",
    "subtopic": "Strings DP",
    "title": "Wildcard Matching",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/wildcard-matching/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZmlQ3vgAOMo",
    "explanation": "A star matches nothing, or eats one more character."
  },
  {
    "id": 2231,
    "step": "Dynamic Programming",
    "subtopic": "Stocks DP",
    "title": "Best Time to Buy and Sell Stock II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nGJmxkUJQGs",
    "explanation": "Add up every rise from one day to the next."
  },
  {
    "id": 2232,
    "step": "Dynamic Programming",
    "subtopic": "Stocks DP",
    "title": "Stock with Cooldown",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    "youtubeUrl": "https://www.youtube.com/watch?v=I7j0F7AHpb8",
    "explanation": "After selling, the next buy starts from day + 2."
  },
  {
    "id": 2233,
    "step": "Dynamic Programming",
    "subtopic": "Stocks DP",
    "title": "Stock with Transaction Fee",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/",
    "youtubeUrl": "https://www.youtube.com/watch?v=k4eK-vEmnKg",
    "explanation": "Buy / sell states with the fee paid once per trade."
  },
  {
    "id": 2234,
    "step": "Dynamic Programming",
    "subtopic": "Stocks DP",
    "title": "Best Time to Buy and Sell Stock III",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-uQGzhYj8BQ",
    "explanation": "Add a transactions-left state with at most 2."
  },
  {
    "id": 2235,
    "step": "Dynamic Programming",
    "subtopic": "Stocks DP",
    "title": "Best Time to Buy and Sell Stock IV",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
    "youtubeUrl": "https://www.youtube.com/watch?v=IV1dHbk5CDc",
    "explanation": "The same as stock III with k transactions."
  },
  {
    "id": 2236,
    "step": "Dynamic Programming",
    "subtopic": "LIS DP",
    "title": "Longest Increasing Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=on2hvxBXJH4",
    "explanation": "Extend the best chain that ends in a smaller value."
  },
  {
    "id": 2237,
    "step": "Dynamic Programming",
    "subtopic": "LIS DP",
    "title": "Print the Longest Increasing Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/printing-longest-increasing-subsequence/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=IFfYfonAFGc",
    "explanation": "Store the previous index and walk back."
  },
  {
    "id": 2238,
    "step": "Dynamic Programming",
    "subtopic": "LIS DP",
    "title": "Largest Divisible Subset",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/largest-divisible-subset/",
    "youtubeUrl": "https://www.youtube.com/watch?v=gDuZwBW9VvM",
    "explanation": "Sort, then LIS where 'smaller' means 'divides'."
  },
  {
    "id": 2239,
    "step": "Dynamic Programming",
    "subtopic": "LIS DP",
    "title": "Longest String Chain",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-string-chain/",
    "youtubeUrl": "https://www.youtube.com/watch?v=YY8iBaYcc4g",
    "explanation": "Sort by length and compare words that differ by one letter."
  },
  {
    "id": 2240,
    "step": "Dynamic Programming",
    "subtopic": "LIS DP",
    "title": "Longest Bitonic Subsequence",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/longest-bitonic-subsequence0824/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=y4vN0WNdrlg",
    "explanation": "LIS from the left plus LIS from the right, minus 1."
  },
  {
    "id": 2241,
    "step": "Dynamic Programming",
    "subtopic": "LIS DP",
    "title": "Number of Longest Increasing Subsequences",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-longest-increasing-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cKVl1TFdNXg",
    "explanation": "Keep the length and the number of ways together."
  },
  {
    "id": 2242,
    "step": "Dynamic Programming",
    "subtopic": "Partition DP",
    "title": "Partition Array for Maximum Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/partition-array-for-maximum-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=PhWWJmaKfMc",
    "explanation": "Try every last block of size up to k."
  },
  {
    "id": 2243,
    "step": "Dynamic Programming",
    "subtopic": "Partition DP",
    "title": "Matrix Chain Multiplication",
    "difficulty": "Hard",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=vRVfmbCFW7Y",
    "explanation": "Try every split point between i and j."
  },
  {
    "id": 2244,
    "step": "Dynamic Programming",
    "subtopic": "Partition DP",
    "title": "Minimum Cost to Cut a Stick",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/",
    "youtubeUrl": "https://www.youtube.com/watch?v=EVxTO5I0d7w",
    "explanation": "Sort the cuts and choose which one to make first."
  },
  {
    "id": 2245,
    "step": "Dynamic Programming",
    "subtopic": "Partition DP",
    "title": "Burst Balloons",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/burst-balloons/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Yz4LlDSlkns",
    "explanation": "Choose the balloon that bursts LAST in each range."
  },
  {
    "id": 2246,
    "step": "Dynamic Programming",
    "subtopic": "Partition DP",
    "title": "Evaluate Boolean Expression to True",
    "difficulty": "Hard",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/boolean-parenthesization5610/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=MM7fXopgyjw",
    "explanation": "Count true and false ways for both sides of each operator."
  },
  {
    "id": 2247,
    "step": "Dynamic Programming",
    "subtopic": "Partition DP",
    "title": "Palindrome Partitioning II",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/palindrome-partitioning-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_H8V5hJUGd0",
    "explanation": "Cut after every palindromic prefix and take the minimum."
  },
  {
    "id": 2248,
    "step": "Dynamic Programming",
    "subtopic": "Squares DP",
    "title": "Maximal Square",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximal-square/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6X7Ha2PrDmM",
    "explanation": "1 + the smallest of top, left and diagonal."
  },
  {
    "id": 2249,
    "step": "Dynamic Programming",
    "subtopic": "Squares DP",
    "title": "Count Square Submatrices with All Ones",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-square-submatrices-with-all-ones/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Square+Submatrices+with+All+Ones",
    "explanation": "The same table as maximal square; add up every cell."
  },
  {
    "id": 184,
    "step": "Tries",
    "subtopic": "Theory",
    "title": "Implement Trie",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/implement-trie-prefix-tree/",
    "youtubeUrl": "https://www.youtube.com/watch?v=dBGUmUQhjaM",
    "explanation": "TrieNode links[26] array."
  },
  {
    "id": 2250,
    "step": "Tries",
    "subtopic": "Theory",
    "title": "Implement Trie II (Advanced Operations)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://takeuforward.org/practice/dsa/trie-implementation-and-advanced-operations",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Implement+Trie+II+%28Advanced+Operations%29",
    "explanation": "Keep two counters per node: words ending here and words passing through."
  },
  {
    "id": 2251,
    "step": "Tries",
    "subtopic": "Trie Problems",
    "title": "Longest Word with All Prefixes",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/longest-valid-word-with-all-prefixes/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=AWnBa91lThI",
    "explanation": "A word counts only if every node on its path ends a word."
  },
  {
    "id": 2252,
    "step": "Tries",
    "subtopic": "Trie Problems",
    "title": "Count Distinct Substrings",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/count-of-distinct-substrings/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=RV0QeTyHZxo",
    "explanation": "Every new trie node is one new substring."
  },
  {
    "id": 2253,
    "step": "Tries",
    "subtopic": "Trie Problems",
    "title": "Maximum XOR of Two Numbers",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=EIhAwfHubE8",
    "explanation": "At each bit, prefer the opposite bit."
  },
  {
    "id": 2254,
    "step": "Tries",
    "subtopic": "Trie Problems",
    "title": "Maximum XOR with an Element from Array",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Q8LhG9Pi5KM",
    "explanation": "Sort the queries by limit and insert numbers as they become allowed."
  },
  {
    "id": 2255,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "Minimum Add to Make Parentheses Valid",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Minimum+Add+to+Make+Parentheses+Valid",
    "explanation": "Count the unmatched opening and closing brackets."
  },
  {
    "id": 2256,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "Count and Say",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-and-say/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+and+Say",
    "explanation": "Read the previous term aloud, group by group."
  },
  {
    "id": 2257,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "Rabin-Karp (Repeated String Match)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/repeated-string-match/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Rabin-Karp+%28Repeated+String+Match%29",
    "explanation": "Compare rolling hashes first and characters only on a hit."
  },
  {
    "id": 2258,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "Z-Function",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/search-pattern-z-algorithm--141631/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Z-Function",
    "explanation": "Z[i] is how far the string matches its own prefix from i."
  },
  {
    "id": 2259,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "Count Palindromic Subsequences",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/count-palindromic-subsequences/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Palindromic+Subsequences",
    "explanation": "Combine the counts of the inner ranges and add 1 when both ends match."
  },
  {
    "id": 185,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "KMP Algorithm",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    "youtubeUrl": "https://www.youtube.com/watch?v=JoF0Z7nVSrA",
    "explanation": "Longest Prefix Suffix (LPS) array."
  },
  {
    "id": 2260,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "Shortest Palindrome",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-palindrome/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Shortest+Palindrome",
    "explanation": "Find the longest palindromic prefix with an LPS array."
  },
  {
    "id": 2261,
    "step": "Advanced Strings",
    "subtopic": "Hard Algorithms",
    "title": "Longest Happy Prefix",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/longest-happy-prefix/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Longest+Happy+Prefix",
    "explanation": "It is the last value of the LPS array."
  },
  {
    "id": 93,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Binary Search to find X in sorted array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/binary-search/",
    "youtubeUrl": "https://www.youtube.com/watch?v=MHf6awe89xw",
    "explanation": "mid = low + (high - low)/2. Reduce search space based on comparison."
  },
  {
    "id": 94,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Implement Lower Bound & Upper Bound",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/implement-lower-bound/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=6zhGS79oQ4k",
    "explanation": "Lower: smallest index arr[i] >= target. Upper: smallest index arr[i] > target."
  },
  {
    "id": 95,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Search Insert Position",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/search-insert-position/",
    "youtubeUrl": "https://www.youtube.com/watch?v=6zhGS79oQ4k",
    "explanation": "Identical to lower bound binary search."
  },
  {
    "id": 96,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Floor and Ceil in Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/ceil-the-floor2802/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=6zhGS79oQ4k",
    "explanation": "Floor: max element <= target. Ceil: min element >= target."
  },
  {
    "id": 98,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Count Occurrences of Number in Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+Count+Occurrences+of+Number+in+Sorted+Array",
    "explanation": "Count = (last_pos - first_pos + 1)."
  },
  {
    "id": 102,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Find Rotation Count in Rotated Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/rotation4723/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=jtSiWTPLwd0",
    "explanation": "Rotation count equals index of min element."
  },
  {
    "id": 97,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "First and Last Position of Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=hjR1IYVx9lY",
    "explanation": "Binary search lower bound and upper bound - 1."
  },
  {
    "id": 99,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Search in Rotated Sorted Array I",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=r3pMQ8-Ad5s",
    "explanation": "Identify sorted half (left/right) and check target bounds."
  },
  {
    "id": 100,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Search in Rotated Sorted Array II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=w2G2W8l__pc",
    "explanation": "If arr[low] == arr[mid] == arr[high], low++ and high--."
  },
  {
    "id": 101,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Find Minimum in Rotated Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nhEMDKMB44g",
    "explanation": "Pick sorted half's min element and eliminate sorted half."
  },
  {
    "id": 103,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Single Element in Sorted Array",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=AZOmHuHadxQ",
    "explanation": "Check index parity (even, odd) before single element."
  },
  {
    "id": 104,
    "step": "Binary Search",
    "subtopic": "1D Arrays",
    "title": "Find Peak Element",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-peak-element/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cXxmbemS6XM",
    "explanation": "If arr[mid] < arr[mid+1], peak is in right half; else left."
  },
  {
    "id": 105,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Find Square Root of N in O(log N)",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/sqrtx/",
    "youtubeUrl": "https://www.youtube.com/watch?v=Bsv3FPUX_BA",
    "explanation": "BS range [1, N]. Check mid * mid <= N."
  },
  {
    "id": 2262,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Kth Missing Positive Number",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/kth-missing-positive-number/",
    "youtubeUrl": "https://www.youtube.com/watch?v=uZ0N_hZpyps",
    "explanation": "arr[i] - i - 1 tells how many numbers are missing before index i."
  },
  {
    "id": 106,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Nth Root of a Number",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/find-nth-root-of-m5843/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=WjpswYrS2nY",
    "explanation": "BS range [1, M]. Calculate mid^N and compare with M."
  },
  {
    "id": 107,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Koko Eating Bananas",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/koko-eating-bananas/",
    "youtubeUrl": "https://www.youtube.com/watch?v=qyfekrNni90",
    "explanation": "BS speed [1, max(piles)]. Calculate total hours needed."
  },
  {
    "id": 108,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Minimum Days to Make M Bouquets",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=TXAuxeYBTdg",
    "explanation": "BS days [min(bloom), max(bloom)]. Check m bouquets formed."
  },
  {
    "id": 109,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Find Smallest Divisor Given Threshold",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UvBKTVaG6U8",
    "explanation": "BS divisor [1, max(nums)]. Sum ceil(num/divisor) <= threshold."
  },
  {
    "id": 110,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Capacity to Ship Packages Within D Days",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    "youtubeUrl": "https://www.youtube.com/watch?v=MG-Ac4TAvTY",
    "explanation": "BS capacity [max(w), sum(w)]. Check total days <= D."
  },
  {
    "id": 111,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Aggressive Cows",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/aggressive-cows/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=R_Mfw4ew-Vo",
    "explanation": "BS min distance between cows. Greedy placement helper."
  },
  {
    "id": 112,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Book Allocation Problem",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=gYmWHvRHu-s",
    "explanation": "BS max pages [max(p), sum(p)]. Validate student count."
  },
  {
    "id": 2263,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Kth Element of Two Sorted Arrays",
    "difficulty": "Medium",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=nv7F4PiLUzo",
    "explanation": "Cut both arrays so that k elements lie on the left."
  },
  {
    "id": 113,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Painter's Partition / Split Array Largest Sum",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/split-array-largest-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=thUd_WJn6wk",
    "explanation": "BS largest sum range [max(nums), sum(nums)]."
  },
  {
    "id": 114,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Median of Two Sorted Arrays",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "youtubeUrl": "https://www.youtube.com/watch?v=NTop3VTjmxk",
    "explanation": "Partition smaller array using BS such that left half max <= right half min."
  },
  {
    "id": 2264,
    "step": "Binary Search",
    "subtopic": "Search Space",
    "title": "Minimize Max Distance to Gas Station",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimize-max-distance-to-gas-station/",
    "youtubeUrl": "https://www.youtube.com/watch?v=kMSBvlZ-_HA",
    "explanation": "Search on the distance itself, using decimals."
  },
  {
    "id": 2265,
    "step": "Binary Search",
    "subtopic": "2D Arrays",
    "title": "Row with Maximum Ones",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/row-with-maximum-ones/",
    "youtubeUrl": "https://www.youtube.com/watch?v=SCz-1TtYxDI",
    "explanation": "Find the first 1 in every sorted row."
  },
  {
    "id": 2266,
    "step": "Binary Search",
    "subtopic": "2D Arrays",
    "title": "Search a 2D Matrix",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-a-2d-matrix/",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZYpYur0znng",
    "explanation": "Treat the matrix as one long sorted array."
  },
  {
    "id": 2267,
    "step": "Binary Search",
    "subtopic": "2D Arrays",
    "title": "Search a 2D Matrix II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/search-a-2d-matrix-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=9ZbB397jU4k",
    "explanation": "Start at the top-right corner and drop a row or a column each step."
  },
  {
    "id": 2268,
    "step": "Binary Search",
    "subtopic": "2D Arrays",
    "title": "Find a Peak Element II",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/find-a-peak-element-ii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=nGGp5XBzC4g",
    "explanation": "Pick the largest value in the middle column and move to its bigger side."
  },
  {
    "id": 2269,
    "step": "Binary Search",
    "subtopic": "2D Arrays",
    "title": "Matrix Median",
    "difficulty": "Hard",
    "leetcodeUrl": "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1",
    "youtubeUrl": "https://www.youtube.com/watch?v=Q9wXgdxJq48",
    "explanation": "Search on the value and count how many are smaller or equal in each row."
  },
  {
    "id": 161,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Longest Substring Without Repeating",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "youtubeUrl": "https://www.youtube.com/watch?v=-zSxTJkcdAo",
    "explanation": "Sliding window with map last_seen_index."
  },
  {
    "id": 162,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Max Consecutive Ones III",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/max-consecutive-ones-iii/",
    "youtubeUrl": "https://www.youtube.com/watch?v=3E4JBHSLpYk",
    "explanation": "Window allowing K zeroes."
  },
  {
    "id": 2270,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Fruit Into Baskets",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/fruit-into-baskets/",
    "youtubeUrl": "https://www.youtube.com/watch?v=e3bs0uA1NhQ",
    "explanation": "Longest window with at most two different values."
  },
  {
    "id": 2271,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Longest Repeating Character Replacement",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-repeating-character-replacement/",
    "youtubeUrl": "https://www.youtube.com/watch?v=_eNhaDCr6P0",
    "explanation": "Window length minus the most frequent letter must be at most k."
  },
  {
    "id": 2272,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Maximum Points You Can Obtain from Cards",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/",
    "youtubeUrl": "https://www.youtube.com/watch?v=pBWCOCS636U",
    "explanation": "Take all k from the left, then swap them one by one for the right."
  },
  {
    "id": 2273,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Binary Subarrays with Sum",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/binary-subarrays-with-sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=XnMdNUkX6VM",
    "explanation": "Count windows with sum at most goal, minus sum at most goal - 1."
  },
  {
    "id": 2274,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Count Number of Nice Subarrays",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/count-number-of-nice-subarrays/",
    "youtubeUrl": "https://www.youtube.com/watch?v=j_QOv9OT9Og",
    "explanation": "Treat odd as 1 and even as 0, then count sums equal to k."
  },
  {
    "id": 2275,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Substrings Containing All Three Characters",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/",
    "youtubeUrl": "https://www.youtube.com/watch?v=xtqN4qlgr8s",
    "explanation": "For each end, use the earliest of the three last-seen indices."
  },
  {
    "id": 2276,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Medium Window",
    "title": "Longest Substring with At Most K Distinct Characters",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/",
    "youtubeUrl": "https://www.youtube.com/watch?v=teM9ZsVRQyc",
    "explanation": "Shrink from the left when the map holds more than k letters."
  },
  {
    "id": 163,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Hard Window",
    "title": "Minimum Window Substring",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-window-substring/",
    "youtubeUrl": "https://www.youtube.com/watch?v=WJaij9ffOIY",
    "explanation": "Expand right, shrink left."
  },
  {
    "id": 2277,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Hard Window",
    "title": "Subarrays with K Different Integers",
    "difficulty": "Hard",
    "leetcodeUrl": "https://leetcode.com/problems/subarrays-with-k-different-integers/",
    "youtubeUrl": "https://www.youtube.com/watch?v=7wYGbV_LsX4",
    "explanation": "At most k, minus at most k - 1."
  },
  {
    "id": 2278,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "title": "Is Subsequence",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/is-subsequence/",
    "youtubeUrl": "https://www.youtube.com/watch?v=99RVfqklbCE",
    "explanation": "Move the first pointer only when the letters match."
  },
  {
    "id": 2279,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "title": "Squares of a Sorted Array",
    "difficulty": "Easy",
    "leetcodeUrl": "https://leetcode.com/problems/squares-of-a-sorted-array/",
    "youtubeUrl": "https://www.youtube.com/watch?v=FPCZsG_AkUg",
    "explanation": "The biggest square is always at one of the two ends."
  },
  {
    "id": 83,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "title": "3-Sum Problem",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=DhFh8Kw7ymk",
    "explanation": "Sort array. Fix i, use two pointers j and k for target -nums[i]."
  },
  {
    "id": 84,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "title": "4-Sum Problem",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/4sum/",
    "youtubeUrl": "https://www.youtube.com/watch?v=eD95WRfh81c",
    "explanation": "Fix pointers i and j, use two pointers k and l. Skip duplicates."
  },
  {
    "id": 2280,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "title": "Two Sum II (Sorted Array)",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    "youtubeUrl": "https://www.youtube.com/watch?v=cQ1Oz4ckceM",
    "explanation": "Too small: move left forward. Too big: move right back."
  },
  {
    "id": 2281,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "title": "Container With Most Water",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/container-with-most-water/",
    "youtubeUrl": "https://www.youtube.com/watch?v=UuiTKBwPgAo",
    "explanation": "Always move the shorter wall."
  },
  {
    "id": 2282,
    "step": "Sliding Window & Two Pointers",
    "subtopic": "Two Pointers",
    "title": "3Sum Closest",
    "difficulty": "Medium",
    "leetcodeUrl": "https://leetcode.com/problems/3sum-closest/",
    "youtubeUrl": "https://www.youtube.com/results?search_query=takeUforward+3Sum+Closest",
    "explanation": "Sort, fix one number, and close in on the target from both ends."
  }
];

// The old sheet repeated 71 questions as "... - Variation N". Old id -> the real question,
// so progress ticked on a repeat is kept on the original.
const striverRetiredIds = {"186": 158, "187": 159, "188": 160, "189": 161, "190": 162, "191": 163, "192": 164, "193": 165, "194": 166, "195": 167, "196": 168, "197": 169, "198": 170, "199": 171, "200": 172, "201": 173, "202": 174, "203": 175, "204": 176, "205": 177, "206": 178, "207": 179, "208": 180, "209": 181, "210": 182, "211": 183, "212": 184, "213": 185, "214": 115, "215": 116, "216": 117, "217": 118, "218": 119, "219": 120, "220": 121, "221": 122, "222": 123, "223": 124, "224": 125, "225": 126, "226": 127, "227": 128, "228": 129, "229": 130, "230": 131, "231": 132, "232": 133, "233": 134, "234": 135, "235": 136, "236": 137, "237": 138, "238": 139, "239": 140, "240": 141, "241": 142, "242": 143, "243": 144, "244": 145, "245": 146, "246": 147, "247": 148, "248": 149, "249": 150, "250": 151, "251": 152, "252": 153, "253": 154, "254": 155, "255": 156, "256": 157, "257": 158, "258": 159, "259": 160, "260": 161, "261": 162, "262": 163, "263": 164, "264": 165, "265": 166, "266": 167, "267": 168, "268": 169, "269": 170, "270": 171, "271": 172, "272": 173, "273": 174, "274": 175, "275": 176, "276": 177, "277": 178, "278": 179, "279": 180, "280": 181, "281": 182, "282": 183, "283": 184, "284": 185, "285": 115, "286": 116, "287": 117, "288": 118, "289": 119, "290": 120, "291": 121, "292": 122, "293": 123, "294": 124, "295": 125, "296": 126, "297": 127, "298": 128, "299": 129, "300": 130, "301": 131, "302": 132, "303": 133, "304": 134, "305": 135, "306": 136, "307": 137, "308": 138, "309": 139, "310": 140, "311": 141, "312": 142, "313": 143, "314": 144, "315": 145, "316": 146, "317": 147, "318": 148, "319": 149, "320": 150, "321": 151, "322": 152, "323": 153, "324": 154, "325": 155, "326": 156, "327": 157, "328": 158, "329": 159, "330": 160, "331": 161, "332": 162, "333": 163, "334": 164, "335": 165, "336": 166, "337": 167, "338": 168, "339": 169, "340": 170, "341": 171, "342": 172, "343": 173, "344": 174, "345": 175, "346": 176, "347": 177, "348": 178, "349": 179, "350": 180, "351": 181, "352": 182, "353": 183, "354": 184, "355": 185, "356": 115, "357": 116, "358": 117, "359": 118, "360": 119, "361": 120, "362": 121, "363": 122, "364": 123, "365": 124, "366": 125, "367": 126, "368": 127, "369": 128, "370": 129, "371": 130, "372": 131, "373": 132, "374": 133, "375": 134, "376": 135, "377": 136, "378": 137, "379": 138, "380": 139, "381": 140, "382": 141, "383": 142, "384": 143, "385": 144, "386": 145, "387": 146, "388": 147, "389": 148, "390": 149, "391": 150, "392": 151, "393": 152, "394": 153, "395": 154, "396": 155, "397": 156, "398": 157, "399": 158, "400": 159, "401": 160, "402": 161, "403": 162, "404": 163, "405": 164, "406": 165, "407": 166, "408": 167, "409": 168, "410": 169, "411": 170, "412": 171, "413": 172, "414": 173, "415": 174, "416": 175, "417": 176, "418": 177, "419": 178, "420": 179, "421": 180, "422": 181, "423": 182, "424": 183, "425": 184, "426": 185, "427": 115, "428": 116, "429": 117, "430": 118, "431": 119, "432": 120, "433": 121, "434": 122, "435": 123, "436": 124, "437": 125, "438": 126, "439": 127, "440": 128, "441": 129, "442": 130, "443": 131, "444": 132, "445": 133, "446": 134, "447": 135, "448": 136, "449": 137, "450": 138, "451": 139, "452": 140, "453": 141, "454": 142, "455": 143};

if (typeof module !== 'undefined') {
  module.exports = striverSheetData;
}
