// C++ solutions, each compiled and tested before it was added here.
// Key: LeetCode slug, "gfg:" + GeeksforGeeks slug, or a question id when the link is shared.
const solutionsData = {
  "gfg:who-will-win-1587115621": {
    "problem": "Return the index of x in the array, or -1 if it is not there.",
    "input": "arr = [7, 3, 9, 4], x = 9",
    "output": "2",
    "idea": "Iterate elements and compare with target.",
    "steps": [
      "Go through the array from index 0.",
      "If arr[i] equals x, return i at once.",
      "If the loop ends, x is missing, so return -1."
    ],
    "code": "class Solution {\npublic:\n    int search(vector<int>& arr, int x) {\n        for (int i = 0; i < (int)arr.size(); i++) {\n            if (arr[i] == x) return i;\n        }\n        return -1;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Return -1 after the loop, not inside an else, or you will stop after the first element."
  },
  "gfg:largest-element-in-array2846": {
    "problem": "Return the largest value in the array.",
    "input": "arr = [4, 11, 2, 8]",
    "output": "11",
    "idea": "Single pass tracking max variable.",
    "steps": [
      "Take the first element as the largest so far.",
      "Compare it with every other element.",
      "Replace it whenever a bigger value appears."
    ],
    "code": "class Solution {\npublic:\n    int largest(vector<int>& arr) {\n        int best = arr[0];\n        for (int value : arr) {\n            if (value > best) best = value;\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Start from arr[0], not from 0. Starting from 0 fails when every number is negative."
  },
  "gfg:second-largest3735": {
    "problem": "Return the second largest different value, or -1 if there is none.",
    "input": "arr = [6, 12, 12, 9]",
    "output": "9",
    "idea": "Single pass maintaining largest and second_largest.",
    "steps": [
      "Keep two values: first and second, both starting at -1.",
      "If the number beats first, the old first becomes second.",
      "Otherwise, if it is smaller than first but beats second, update second."
    ],
    "code": "class Solution {\npublic:\n    int getSecondLargest(vector<int>& arr) {\n        int first = -1, second = -1;\n        for (int value : arr) {\n            if (value > first) {\n                second = first;\n                first = value;\n            } else if (value < first && value > second) {\n                second = value;\n            }\n        }\n        return second;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Check value < first in the second condition, or a repeated maximum becomes the \"second largest\"."
  },
  "check-if-array-is-sorted-and-rotated": {
    "problem": "Say whether the array is a sorted (non-decreasing) array that was rotated some number of times.",
    "input": "nums = [4, 6, 1, 2]",
    "output": "true",
    "idea": "Count drop points where nums[i] > nums[(i+1)%N]. Must be <= 1.",
    "steps": [
      "Compare every element with the next one, treating the array as a circle.",
      "Count the places where the value drops.",
      "A sorted and rotated array has at most one drop."
    ],
    "code": "class Solution {\npublic:\n    bool check(vector<int>& nums) {\n        int n = nums.size(), drops = 0;\n        for (int i = 0; i < n; i++) {\n            if (nums[i] > nums[(i + 1) % n]) drops++;\n        }\n        return drops <= 1;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Use (i + 1) % n so that the last element is compared with the first."
  },
  "57": {
    "problem": "Move every element one place to the left. The first element goes to the end.",
    "input": "arr = [5, 8, 2, 6]",
    "output": "[8, 2, 6, 5]",
    "idea": "Save arr[0], shift elements left, place saved temp at end.",
    "steps": [
      "Save the first element.",
      "Copy each element into the place on its left.",
      "Put the saved element at the end."
    ],
    "code": "class Solution {\npublic:\n    void rotateLeftByOne(vector<int>& arr) {\n        if (arr.empty()) return;\n        int first = arr[0];\n        for (int i = 1; i < (int)arr.size(); i++) {\n            arr[i - 1] = arr[i];\n        }\n        arr[arr.size() - 1] = first;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Save the first element before shifting, because the first copy overwrites it."
  },
  "move-zeroes": {
    "problem": "Push all zeros to the end and keep the order of the other numbers. Do it in the same array.",
    "input": "nums = [0, 4, 0, 7, 1]",
    "output": "[4, 7, 1, 0, 0]",
    "idea": "Pointer k for zeroes. Swap non-zero element with arr[k].",
    "steps": [
      "Keep an index `place` for the next non-zero number.",
      "Walk through the array; when a number is not zero, swap it into `place`.",
      "Move `place` forward after each swap."
    ],
    "code": "class Solution {\npublic:\n    void moveZeroes(vector<int>& nums) {\n        int place = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (nums[i] != 0) {\n                swap(nums[i], nums[place]);\n                place++;\n            }\n        }\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "`place` moves only when a non-zero number is placed, not on every step."
  },
  "remove-duplicates-from-sorted-array": {
    "problem": "The array is sorted. Keep one copy of each value at the front and return how many there are.",
    "input": "nums = [2, 2, 5, 5, 9]",
    "output": "3, and nums starts with [2, 5, 9]",
    "idea": "Two pointers i and j. Copy unique elements to index i.",
    "steps": [
      "The first element always stays.",
      "Compare each element with the last one you kept.",
      "If it is different, place it next and increase the count."
    ],
    "code": "class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        if (nums.empty()) return 0;\n        int kept = 1;\n        for (int i = 1; i < (int)nums.size(); i++) {\n            if (nums[i] != nums[kept - 1]) {\n                nums[kept] = nums[i];\n                kept++;\n            }\n        }\n        return kept;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "This works only because the array is sorted, so equal values sit side by side."
  },
  "max-consecutive-ones": {
    "problem": "Find the length of the longest run of 1s in an array of 0s and 1s.",
    "input": "nums = [1, 0, 1, 1, 1, 0]",
    "output": "3",
    "idea": "Track streak for 1s, update max, reset when 0 is met.",
    "steps": [
      "Keep a running count of 1s.",
      "On a 1, add one and update the best.",
      "On a 0, set the count back to 0."
    ],
    "code": "class Solution {\npublic:\n    int findMaxConsecutiveOnes(vector<int>& nums) {\n        int count = 0, best = 0;\n        for (int value : nums) {\n            if (value == 1) {\n                count++;\n                best = max(best, count);\n            } else {\n                count = 0;\n            }\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Update the best inside the loop, or a run that ends at the last element is missed."
  },
  "missing-number": {
    "problem": "The array holds n different numbers from 0 to n. Return the one that is missing.",
    "input": "nums = [4, 0, 2, 1]",
    "output": "3",
    "idea": "XOR sum 0..N with XOR sum of array elements.",
    "steps": [
      "The full sum 0 + 1 + ... + n is n * (n + 1) / 2.",
      "Subtract every number in the array from it.",
      "What is left is the missing number."
    ],
    "code": "class Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        int n = nums.size();\n        int left = n * (n + 1) / 2;\n        for (int value : nums) left -= value;\n        return left;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "n is the size of the array, but the numbers go up to n, so there are n + 1 possible values."
  },
  "single-number": {
    "problem": "Every number appears twice except one. Find that one.",
    "input": "nums = [6, 3, 6, 8, 3]",
    "output": "8",
    "idea": "XOR all elements. Duplicates cancel out.",
    "steps": [
      "Start with 0.",
      "XOR every number into it.",
      "Equal numbers cancel out, so only the single one remains."
    ],
    "code": "class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int result = 0;\n        for (int value : nums) result ^= value;\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "a ^ a = 0 and a ^ 0 = a. The order of the numbers does not matter."
  },
  "two-sum": {
    "problem": "Return the indices of the two numbers that add up to the target.",
    "input": "nums = [5, 1, 7, 4], target = 9",
    "output": "[0, 3]",
    "idea": "For each number, ask whether target - number was already seen. A hash map answers that in one step.",
    "steps": [
      "Go through the array once.",
      "The partner you need is target - nums[i].",
      "If the partner is already in the map, return both indices; otherwise store this number with its index."
    ],
    "code": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> seen; // value -> index\n        for (int i = 0; i < (int)nums.size(); i++) {\n            int need = target - nums[i];\n            if (seen.count(need)) return {seen[need], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Look up first and store after, or a number can be paired with itself."
  },
  "majority-element": {
    "problem": "One value appears more than n / 2 times. Return it.",
    "input": "nums = [3, 7, 7, 3, 7]",
    "output": "7",
    "idea": "Boyer-Moore Voting algorithm.",
    "steps": [
      "Keep a candidate and a count.",
      "If the count is 0, the current number becomes the candidate.",
      "Same number: count + 1. Different number: count - 1."
    ],
    "code": "class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        int candidate = 0, count = 0;\n        for (int value : nums) {\n            if (count == 0) candidate = value;\n            if (value == candidate) count++;\n            else count--;\n        }\n        return candidate;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "This is Moore's voting. It works because the majority value cannot be fully cancelled by the others."
  },
  "gfg:leaders-in-an-array-1587115620": {
    "problem": "A leader is greater than or equal to everything on its right. Return all leaders from left to right.",
    "input": "arr = [10, 3, 8, 2, 5]",
    "output": "[10, 8, 5]",
    "idea": "Traverse right to left, keep track of max_from_right.",
    "steps": [
      "Start from the right, because the last element is always a leader.",
      "Keep the largest value seen so far.",
      "Each element that is at least that value is a leader; reverse the list at the end."
    ],
    "code": "class Solution {\npublic:\n    vector<int> leaders(vector<int>& arr) {\n        vector<int> result;\n        int best = INT_MIN;\n        for (int i = (int)arr.size() - 1; i >= 0; i--) {\n            if (arr[i] >= best) {\n                best = arr[i];\n                result.push_back(arr[i]);\n            }\n        }\n        reverse(result.begin(), result.end());\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "You collect from right to left, so reverse before returning."
  },
  "best-time-to-buy-and-sell-stock": {
    "problem": "Buy on one day and sell on a later day. Return the biggest profit, or 0 if you cannot make one.",
    "input": "prices = [8, 3, 5, 2, 6]",
    "output": "4",
    "idea": "The best sale on any day uses the cheapest price before it, so remember that minimum while scanning.",
    "steps": [
      "Remember the cheapest price seen so far.",
      "On each day, the profit from selling today is price - cheapest.",
      "Keep the best profit."
    ],
    "code": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int cheapest = INT_MAX, best = 0;\n        for (int price : prices) {\n            cheapest = min(cheapest, price);\n            best = max(best, price - cheapest);\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "You must buy before you sell, so max - min of the whole array is wrong."
  },
  "merge-sorted-array": {
    "problem": "nums1 has m sorted numbers followed by n empty places. Merge the n sorted numbers of nums2 into it.",
    "input": "nums1 = [2, 5, 9, 0, 0], m = 3, nums2 = [4, 6], n = 2",
    "output": "[2, 4, 5, 6, 9]",
    "idea": "The empty space is at the end, so fill from the back with the larger of the two last elements.",
    "steps": [
      "Point at the last real element of both arrays and at the last place of nums1.",
      "Put the larger of the two at that place and move back.",
      "Stop when nums2 is used up."
    ],
    "code": "class Solution {\npublic:\n    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n        int i = m - 1, j = n - 1, place = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) {\n                nums1[place--] = nums1[i--];\n            } else {\n                nums1[place--] = nums2[j--];\n            }\n        }\n    }\n};",
    "time": "O(m + n)",
    "space": "O(1)",
    "mistake": "Fill from the back. Filling from the front overwrites numbers you still need."
  },
  "gfg:find-missing-and-repeating2512": {
    "problem": "The array should hold 1 to n, but one number appears twice and one is missing. Return [repeating, missing].",
    "input": "arr = [3, 1, 5, 3, 2]",
    "output": "[3, 4]",
    "idea": "Math equations for sum and sum of squares or XOR partitioning.",
    "steps": [
      "Let R be the repeating and M the missing number.",
      "(sum of array - sum of 1..n) gives R - M.",
      "(sum of squares - squares of 1..n) divided by (R - M) gives R + M.",
      "Add the two results and halve to get R."
    ],
    "code": "class Solution {\npublic:\n    vector<int> findTwoElement(vector<int>& arr) {\n        long long diff = 0, squareDiff = 0;\n        for (int i = 0; i < (int)arr.size(); i++) {\n            long long have = arr[i], want = i + 1;\n            diff += have - want;                       // R - M\n            squareDiff += have * have - want * want;   // R*R - M*M\n        }\n        long long sum = squareDiff / diff;             // R + M\n        long long repeating = (diff + sum) / 2;\n        long long missing = sum - repeating;\n        return {(int)repeating, (int)missing};\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Use long long. The sum of squares does not fit in an int for big n."
  },
  "rotate-array": {
    "problem": "Move the array k places to the right. Elements that fall off the end come back at the front.",
    "input": "nums = [1, 2, 3, 4, 5], k = 2",
    "output": "[4, 5, 1, 2, 3]",
    "idea": "Reversing the whole array brings the last k elements to the front; reversing each part then fixes the order.",
    "steps": [
      "Reduce k with k % n.",
      "Reverse the whole array.",
      "Reverse the first k elements, then reverse the rest."
    ],
    "code": "class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        int n = nums.size();\n        k = k % n;\n        reverse(nums.begin(), nums.end());\n        reverse(nums.begin(), nums.begin() + k);\n        reverse(nums.begin() + k, nums.end());\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Do k = k % n first. k can be larger than the array."
  },
  "gfg:union-of-two-sorted-arrays-1587115621": {
    "problem": "Both arrays are sorted. Return every different value from the two arrays, in sorted order.",
    "input": "a = [1, 3, 3, 6], b = [2, 3, 7]",
    "output": "[1, 2, 3, 6, 7]",
    "idea": "Two pointers on both arrays, append smaller unique elements.",
    "steps": [
      "Point at the start of both arrays.",
      "Take the smaller value and move that pointer.",
      "Add it only if it differs from the last value you added."
    ],
    "code": "class Solution {\npublic:\n    vector<int> findUnion(vector<int>& a, vector<int>& b) {\n        vector<int> result;\n        int i = 0, j = 0;\n        while (i < (int)a.size() || j < (int)b.size()) {\n            int value;\n            if (j == (int)b.size() || (i < (int)a.size() && a[i] <= b[j])) value = a[i++];\n            else value = b[j++];\n\n            if (result.empty() || result.back() != value) result.push_back(value);\n        }\n        return result;\n    }\n};",
    "time": "O(n + m)",
    "space": "O(1) extra",
    "mistake": "Compare with the last value in the answer. That removes repeats inside one array and across both."
  },
  "sort-colors": {
    "problem": "The array has only 0, 1 and 2. Sort it in one pass without using sort().",
    "input": "nums = [2, 0, 1, 2, 0]",
    "output": "[0, 0, 1, 2, 2]",
    "idea": "Keep three zones: 0s on the left, 2s on the right, and 1s between them.",
    "steps": [
      "`low` marks where the next 0 goes, `high` where the next 2 goes.",
      "On 0: swap with low and move both low and mid.",
      "On 1: move mid.",
      "On 2: swap with high and move only high."
    ],
    "code": "class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int low = 0, mid = 0, high = (int)nums.size() - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) swap(nums[low++], nums[mid++]);\n            else if (nums[mid] == 1) mid++;\n            else swap(nums[mid], nums[high--]);\n        }\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "After swapping with high, do not move mid. The number that came back has not been checked yet."
  },
  "rearrange-array-elements-by-sign": {
    "problem": "Half the numbers are positive and half negative. Return them alternating, starting with a positive, in their original order.",
    "input": "nums = [4, 6, -1, -3]",
    "output": "[4, -1, 6, -3]",
    "idea": "Place positives at even indices and negatives at odd indices.",
    "steps": [
      "Make an answer array of the same size.",
      "Positives go to index 0, 2, 4...",
      "Negatives go to index 1, 3, 5..."
    ],
    "code": "class Solution {\npublic:\n    vector<int> rearrangeArray(vector<int>& nums) {\n        vector<int> result(nums.size());\n        int positive = 0, negative = 1;\n        for (int value : nums) {\n            if (value > 0) {\n                result[positive] = value;\n                positive += 2;\n            } else {\n                result[negative] = value;\n                negative += 2;\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Each index moves by 2, not by 1."
  },
  "reverse-string": {
    "problem": "Reverse the characters in the same array, without a second array.",
    "input": "s = ['c', 'o', 'd', 'e']",
    "output": "['e', 'd', 'o', 'c']",
    "idea": "Swap the first and last characters and walk inwards until the two ends meet.",
    "steps": [
      "Put one index at each end.",
      "Swap the two characters.",
      "Move both inwards until they meet."
    ],
    "code": "class Solution {\npublic:\n    void reverseString(vector<char>& s) {\n        int left = 0, right = (int)s.size() - 1;\n        while (left < right) {\n            swap(s[left], s[right]);\n            left++;\n            right--;\n        }\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Loop while left < right. Going through the full length swaps everything back."
  },
  "valid-palindrome": {
    "problem": "Look only at letters and digits and ignore upper / lower case. Does the text read the same both ways?",
    "input": "s = \"Never odd, or even\"",
    "output": "true",
    "idea": "Skip anything that is not a letter or digit, lowercase the rest, compare both ends.",
    "steps": [
      "Put one index at each end.",
      "Skip characters that are not letters or digits.",
      "Compare in lowercase; any mismatch means false."
    ],
    "code": "class Solution {\npublic:\n    bool isPalindrome(string s) {\n        int left = 0, right = (int)s.size() - 1;\n        while (left < right) {\n            while (left < right && !isalnum(s[left])) left++;\n            while (left < right && !isalnum(s[right])) right--;\n            if (tolower(s[left]) != tolower(s[right])) return false;\n            left++;\n            right--;\n        }\n        return true;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Keep checking left < right inside the skipping loops, or you can run off the string."
  },
  "valid-anagram": {
    "problem": "Do both words use exactly the same letters, the same number of times?",
    "input": "s = \"listen\", t = \"silent\"",
    "output": "true",
    "idea": "Anagrams have equal letter counts, so count up with one word and down with the other.",
    "steps": [
      "Different lengths can never match.",
      "Add 1 for each letter of s and subtract 1 for each letter of t.",
      "Every count must finish at 0."
    ],
    "code": "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        if (s.size() != t.size()) return false;\n        int count[26] = {0};\n        for (int i = 0; i < (int)s.size(); i++) {\n            count[s[i] - 'a']++;\n            count[t[i] - 'a']--;\n        }\n        for (int c : count) {\n            if (c != 0) return false;\n        }\n        return true;\n    }\n};",
    "time": "O(n)",
    "space": "O(1), only 26 counters",
    "mistake": "Check the lengths first. It saves work and avoids wrong reads."
  },
  "first-unique-character-in-a-string": {
    "problem": "Return the index of the first letter that appears only once, or -1.",
    "input": "s = \"aabcbd\"",
    "output": "3",
    "idea": "Count every letter once, then scan again and return the first letter whose count is 1.",
    "steps": [
      "First pass: count every letter.",
      "Second pass: go through the string again in order.",
      "Return the first index whose letter has count 1."
    ],
    "code": "class Solution {\npublic:\n    int firstUniqChar(string s) {\n        int count[26] = {0};\n        for (char c : s) count[c - 'a']++;\n        for (int i = 0; i < (int)s.size(); i++) {\n            if (count[s[i] - 'a'] == 1) return i;\n        }\n        return -1;\n    }\n};",
    "time": "O(n)",
    "space": "O(1), only 26 counters",
    "mistake": "The second pass goes over the string, not over a to z, because the order in the string matters."
  },
  "longest-common-prefix": {
    "problem": "Find the longest beginning that all the words share.",
    "input": "strs = [\"code\", \"coder\", \"cold\"]",
    "output": "\"co\"",
    "idea": "The answer is a prefix of the first word, so cut it down until every other word starts with it.",
    "steps": [
      "Take the first word as the prefix.",
      "For each other word, remove the last letter of the prefix until the word starts with it.",
      "If the prefix becomes empty, return \"\"."
    ],
    "code": "class Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        string prefix = strs[0];\n        for (string& word : strs) {\n            while (word.compare(0, prefix.size(), prefix) != 0) {\n                prefix.pop_back();\n            }\n        }\n        return prefix;\n    }\n};",
    "time": "O(total letters)",
    "space": "O(1) extra",
    "mistake": "Compare only the beginning of each word. A match in the middle does not count."
  },
  "isomorphic-strings": {
    "problem": "Can you turn s into t by replacing each letter with one fixed letter, with no two letters sharing a replacement?",
    "input": "s = \"paper\", t = \"title\"",
    "output": "true",
    "idea": "Two strings match when equal letters sit at the same positions, so compare where each letter was last seen.",
    "steps": [
      "For each string, remember the last position of every letter.",
      "At index i, both letters must have the same last position.",
      "Store i + 1 for both letters."
    ],
    "code": "class Solution {\npublic:\n    bool isIsomorphic(string s, string t) {\n        int lastS[256] = {0}, lastT[256] = {0};\n        for (int i = 0; i < (int)s.size(); i++) {\n            unsigned char a = s[i], b = t[i];\n            if (lastS[a] != lastT[b]) return false;\n            lastS[a] = i + 1;\n            lastT[b] = i + 1;\n        }\n        return true;\n    }\n};",
    "time": "O(n)",
    "space": "O(1), 256 counters",
    "mistake": "Check both directions. \"badc\" and \"baba\" pass if you only map s to t."
  },
  "rotate-string": {
    "problem": "Moving the first letter to the end is one shift. Can some shifts turn s into goal?",
    "input": "s = \"abcde\", goal = \"cdeab\"",
    "output": "true",
    "idea": "Check string length match and goal in s+s.",
    "steps": [
      "The lengths must be equal.",
      "Write s twice: s + s contains every rotation of s.",
      "Check whether goal appears inside it."
    ],
    "code": "class Solution {\npublic:\n    bool rotateString(string s, string goal) {\n        if (s.size() != goal.size()) return false;\n        return (s + s).find(goal) != string::npos;\n    }\n};",
    "time": "O(n * n) in the worst case",
    "space": "O(n)",
    "mistake": "Do not skip the length check. \"aa\" is inside \"aaaa\" but is not a rotation of \"aaa\"."
  },
  "roman-to-integer": {
    "problem": "Convert a Roman numeral to a number.",
    "input": "s = \"XLIV\"",
    "output": "44",
    "idea": "Add each symbol, but subtract it when a bigger symbol comes right after it.",
    "steps": [
      "Find the value of each letter.",
      "If the next letter is bigger, subtract this value.",
      "Otherwise add it."
    ],
    "code": "class Solution {\npublic:\n    int value(char c) {\n        switch (c) {\n            case 'I': return 1;\n            case 'V': return 5;\n            case 'X': return 10;\n            case 'L': return 50;\n            case 'C': return 100;\n            case 'D': return 500;\n            default: return 1000; // 'M'\n        }\n    }\n\n    int romanToInt(string s) {\n        int total = 0;\n        for (int i = 0; i < (int)s.size(); i++) {\n            int current = value(s[i]);\n            if (i + 1 < (int)s.size() && current < value(s[i + 1])) total -= current;\n            else total += current;\n        }\n        return total;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Check that i + 1 is inside the string before reading the next letter."
  },
  "merge-strings-alternately": {
    "problem": "Build a new string by taking one letter from each word in turn. Add the leftover letters at the end.",
    "input": "word1 = \"ace\", word2 = \"bdfgh\"",
    "output": "\"abcdefgh\"",
    "idea": "Take one letter from each word in turn, then append whatever is left over.",
    "steps": [
      "Loop up to the longer length.",
      "Add word1[i] if it exists.",
      "Add word2[i] if it exists."
    ],
    "code": "class Solution {\npublic:\n    string mergeAlternately(string word1, string word2) {\n        string result;\n        int longest = max(word1.size(), word2.size());\n        for (int i = 0; i < longest; i++) {\n            if (i < (int)word1.size()) result += word1[i];\n            if (i < (int)word2.size()) result += word2[i];\n        }\n        return result;\n    }\n};",
    "time": "O(n + m)",
    "space": "O(n + m)",
    "mistake": "Loop to the longer length and check each index. Then there is no separate step for leftovers."
  },
  "reverse-words-in-a-string-iii": {
    "problem": "Reverse the letters inside every word, but keep the words in the same places.",
    "input": "s = \"keep it easy\"",
    "output": "\"peek ti ysae\"",
    "idea": "Split on spaces, reverse each word on its own, join them back in the same order.",
    "steps": [
      "Remember where the current word starts.",
      "When you reach a space or the end, reverse that word.",
      "The next word starts after the space."
    ],
    "code": "class Solution {\npublic:\n    string reverseWords(string s) {\n        int start = 0;\n        for (int i = 0; i <= (int)s.size(); i++) {\n            if (i == (int)s.size() || s[i] == ' ') {\n                reverse(s.begin() + start, s.begin() + i);\n                start = i + 1;\n            }\n        }\n        return s;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Let i go up to s.size() so that the last word, which has no space after it, is reversed too."
  },
  "ransom-note": {
    "problem": "Can you write the note using letters cut from the magazine? Each letter can be used once.",
    "input": "ransomNote = \"aab\", magazine = \"baa\"",
    "output": "true",
    "idea": "Count letters in the magazine and subtract as the note uses them; a negative count means no.",
    "steps": [
      "Count the letters in the magazine.",
      "For each letter of the note, take one away.",
      "If a count goes below 0, the letter has run out."
    ],
    "code": "class Solution {\npublic:\n    bool canConstruct(string ransomNote, string magazine) {\n        int count[26] = {0};\n        for (char c : magazine) count[c - 'a']++;\n        for (char c : ransomNote) {\n            count[c - 'a']--;\n            if (count[c - 'a'] < 0) return false;\n        }\n        return true;\n    }\n};",
    "time": "O(n + m)",
    "space": "O(1), only 26 counters",
    "mistake": "Count the magazine, not the note. Extra magazine letters are fine."
  },
  "add-strings": {
    "problem": "Add two big numbers given as strings, without converting the whole strings to numbers.",
    "input": "num1 = \"58\", num2 = \"967\"",
    "output": "\"1025\"",
    "idea": "Add digit by digit from the right with a carry, exactly like on paper.",
    "steps": [
      "Start from the last digit of both strings with carry = 0.",
      "Add the two digits and the carry; write sum % 10 and carry sum / 10.",
      "Continue until both strings and the carry are finished, then reverse."
    ],
    "code": "class Solution {\npublic:\n    string addStrings(string num1, string num2) {\n        int i = (int)num1.size() - 1, j = (int)num2.size() - 1, carry = 0;\n        string result;\n        while (i >= 0 || j >= 0 || carry > 0) {\n            int sum = carry;\n            if (i >= 0) sum += num1[i--] - '0';\n            if (j >= 0) sum += num2[j--] - '0';\n            result += char('0' + sum % 10);\n            carry = sum / 10;\n        }\n        reverse(result.begin(), result.end());\n        return result;\n    }\n};",
    "time": "O(max(n, m))",
    "space": "O(max(n, m))",
    "mistake": "Keep looping while there is a carry, or \"9\" + \"1\" gives \"0\"."
  },
  "largest-odd-number-in-string": {
    "problem": "Return the largest odd number that is a continuous part of the digit string, or \"\".",
    "input": "num = \"73528\"",
    "output": "\"735\"",
    "idea": "Find rightmost odd digit.",
    "steps": [
      "A number is odd when its last digit is odd.",
      "Starting at index 0 always gives the longest, so the largest, number.",
      "Scan from the right and cut after the first odd digit."
    ],
    "code": "class Solution {\npublic:\n    string largestOddNumber(string num) {\n        for (int i = (int)num.size() - 1; i >= 0; i--) {\n            if ((num[i] - '0') % 2 == 1) return num.substr(0, i + 1);\n        }\n        return \"\";\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Only the last digit decides odd or even. You never need to compare numbers."
  },
  "maximum-nesting-depth-of-the-parentheses": {
    "problem": "How many brackets deep does the expression go?",
    "input": "s = \"(1+(2*3))+((4))\"",
    "output": "2",
    "idea": "Count depth of open brackets.",
    "steps": [
      "Keep a depth counter.",
      "On '(' add 1 and update the best.",
      "On ')' subtract 1."
    ],
    "code": "class Solution {\npublic:\n    int maxDepth(string s) {\n        int depth = 0, best = 0;\n        for (char c : s) {\n            if (c == '(') best = max(best, ++depth);\n            else if (c == ')') depth--;\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "You do not need a stack. Only the number of open brackets matters."
  },
  "remove-outermost-parentheses": {
    "problem": "The string is made of balanced groups. Remove the first and last bracket of every group.",
    "input": "s = \"(()())(())\"",
    "output": "\"()()()\"",
    "idea": "Track bracket depth count to strip outer parens.",
    "steps": [
      "Keep a depth counter.",
      "Keep '(' only if a bracket is already open.",
      "Keep ')' only if one is still open after closing it."
    ],
    "code": "class Solution {\npublic:\n    string removeOuterParentheses(string s) {\n        string result;\n        int depth = 0;\n        for (char c : s) {\n            if (c == '(') {\n                if (depth > 0) result += c;\n                depth++;\n            } else {\n                depth--;\n                if (depth > 0) result += c;\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "For '(' check before adding to depth; for ')' subtract first and then check."
  },
  "count-binary-substrings": {
    "problem": "Count the parts that have equal numbers of 0s and 1s, with all 0s together and all 1s together.",
    "input": "s = \"00110\"",
    "output": "3",
    "idea": "Write down the lengths of equal-character groups; each neighbouring pair adds min(a, b).",
    "steps": [
      "Measure the length of each group of equal characters.",
      "Two neighbouring groups of size a and b give min(a, b) valid parts.",
      "Add these up, keeping only the previous and current group."
    ],
    "code": "class Solution {\npublic:\n    int countBinarySubstrings(string s) {\n        int previous = 0, current = 1, total = 0;\n        for (int i = 1; i < (int)s.size(); i++) {\n            if (s[i] == s[i - 1]) {\n                current++;\n            } else {\n                total += min(previous, current);\n                previous = current;\n                current = 1;\n            }\n        }\n        return total + min(previous, current);\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Add once more after the loop for the last pair of groups."
  },
  "reverse-words-in-a-string": {
    "problem": "Return the words in opposite order with single spaces. Extra spaces in the input disappear.",
    "input": "s = \"  learn  c plus \"",
    "output": "\"plus c learn\"",
    "idea": "stringstream splits on spaces for you and skips the extra ones.",
    "steps": [
      "Read the words one by one with a stringstream.",
      "Put each new word in front of the answer.",
      "Add a space only when the answer is not empty."
    ],
    "code": "class Solution {\npublic:\n    string reverseWords(string s) {\n        stringstream words(s);\n        string word, result;\n        while (words >> word) {\n            if (result.empty()) result = word;\n            else result = word + \" \" + result;\n        }\n        return result;\n    }\n};",
    "time": "O(n) reading, O(n * n) at worst for joining in front",
    "space": "O(n)",
    "mistake": "Do not add the space for the first word, or the answer ends with an extra space."
  },
  "sort-characters-by-frequency": {
    "problem": "Rebuild the string so that the letters used most often come first and equal letters stay together.",
    "input": "s = \"banana\"",
    "output": "\"aaannb\"",
    "idea": "Frequency bucket sort or max-heap.",
    "steps": [
      "Count every character.",
      "Put (count, character) pairs in a vector and sort it from largest to smallest.",
      "Write each character count times."
    ],
    "code": "class Solution {\npublic:\n    string frequencySort(string s) {\n        int count[128] = {0};\n        for (char c : s) count[(int)c]++;\n\n        vector<pair<int, char>> order;\n        for (int c = 0; c < 128; c++) {\n            if (count[c] > 0) order.push_back({count[c], (char)c});\n        }\n        sort(order.rbegin(), order.rend()); // biggest count first\n\n        string result;\n        for (auto& item : order) result += string(item.first, item.second);\n        return result;\n    }\n};",
    "time": "O(n) plus sorting at most 128 pairs",
    "space": "O(n)",
    "mistake": "Upper and lower case are different characters here."
  },
  "group-anagrams": {
    "problem": "Put words that use the same letters into the same group.",
    "input": "strs = [\"tea\", \"bat\", \"eat\"]",
    "output": "[[\"tea\", \"eat\"], [\"bat\"]] in any order",
    "idea": "Sorting the letters gives the same key for every anagram, so use it as the map key.",
    "steps": [
      "Sort the letters of each word to get a key.",
      "Add the word to the list stored under that key.",
      "Return all the lists."
    ],
    "code": "class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        unordered_map<string, vector<string>> groups;\n        for (string& word : strs) {\n            string key = word;\n            sort(key.begin(), key.end());\n            groups[key].push_back(word);\n        }\n\n        vector<vector<string>> result;\n        for (auto& group : groups) result.push_back(group.second);\n        return result;\n    }\n};",
    "time": "O(n * k log k)",
    "space": "O(n * k), where k is the word length",
    "mistake": "Sort a copy. You still need the original word for the answer."
  },
  "string-compression": {
    "problem": "Replace each run of equal characters by the character and its count, in the same array. Skip the count when it is 1. Return the new length.",
    "input": "chars = ['a', 'a', 'a', 'b']",
    "output": "3, and chars starts with ['a', '3', 'b']",
    "idea": "Walk through each run of equal characters and write the character plus its count back in place.",
    "steps": [
      "Count how long the current run is.",
      "Write the character once.",
      "If the run is longer than 1, write its count digit by digit."
    ],
    "code": "class Solution {\npublic:\n    int compress(vector<char>& chars) {\n        int write = 0, i = 0, n = chars.size();\n        while (i < n) {\n            char current = chars[i];\n            int count = 0;\n            while (i < n && chars[i] == current) {\n                i++;\n                count++;\n            }\n            chars[write++] = current;\n            if (count > 1) {\n                for (char digit : to_string(count)) chars[write++] = digit;\n            }\n        }\n        return write;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "A count such as 12 takes two places: '1' and '2'. to_string handles that."
  },
  "fizz-buzz": {
    "problem": "For 1 to n, write \"Fizz\" for multiples of 3, \"Buzz\" for 5, \"FizzBuzz\" for both, and the number otherwise.",
    "input": "n = 5",
    "output": "[\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]",
    "idea": "Test divisibility by 15 first, then 3, then 5; the order of checks is the whole trick.",
    "steps": [
      "Loop from 1 to n.",
      "Start with an empty word; add \"Fizz\" if divisible by 3 and \"Buzz\" if divisible by 5.",
      "If the word is still empty, use the number."
    ],
    "code": "class Solution {\npublic:\n    vector<string> fizzBuzz(int n) {\n        vector<string> result;\n        for (int i = 1; i <= n; i++) {\n            string word;\n            if (i % 3 == 0) word += \"Fizz\";\n            if (i % 5 == 0) word += \"Buzz\";\n            if (word.empty()) word = to_string(i);\n            result.push_back(word);\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "If you use if / else instead, test 15 first. Otherwise 15 becomes only \"Fizz\"."
  },
  "add-digits": {
    "problem": "Keep adding the digits of the number until only one digit is left.",
    "input": "num = 187",
    "output": "7",
    "idea": "Keep summing digits until one is left, then notice the pattern with n % 9.",
    "steps": [
      "While the number has more than one digit, add its digits.",
      "Use the sum as the new number.",
      "1 + 8 + 7 = 16, then 1 + 6 = 7."
    ],
    "code": "class Solution {\npublic:\n    int addDigits(int num) {\n        while (num >= 10) {\n            int sum = 0;\n            while (num > 0) {\n                sum += num % 10;\n                num /= 10;\n            }\n            num = sum;\n        }\n        return num;\n    }\n};",
    "time": "O(log n)",
    "space": "O(1)",
    "mistake": "Shortcut to know: for num > 0 the answer is 1 + (num - 1) % 9."
  },
  "water-bottles": {
    "problem": "You drink full bottles and can swap a fixed number of empty ones for a full one. How many can you drink?",
    "input": "numBottles = 9, numExchange = 4",
    "output": "11",
    "idea": "Act it out: drink, exchange empties, and carry the leftover empties to the next round.",
    "steps": [
      "Drink all the bottles you have; they become empties.",
      "Swap groups of numExchange empties for full bottles.",
      "The new empties are the leftovers plus the bottles you just drank."
    ],
    "code": "class Solution {\npublic:\n    int numWaterBottles(int numBottles, int numExchange) {\n        int drunk = numBottles, empties = numBottles;\n        while (empties >= numExchange) {\n            int full = empties / numExchange;\n            drunk += full;\n            empties = empties % numExchange + full;\n        }\n        return drunk;\n    }\n};",
    "time": "O(log n)",
    "space": "O(1)",
    "mistake": "Do not lose the leftover empties (empties % numExchange). They count in the next swap."
  },
  "happy-number": {
    "problem": "Replace the number by the sum of the squares of its digits, again and again. Does it reach 1?",
    "input": "n = 23",
    "output": "true (4 + 9 = 13, 1 + 9 = 10, 1 + 0 = 1)",
    "idea": "Replace the number by the sum of squared digits; if a value repeats, it will never reach 1.",
    "steps": [
      "Write a helper that adds the squares of the digits.",
      "Store every number you have seen in a set.",
      "Stop at 1 (happy) or at a repeated number (not happy)."
    ],
    "code": "class Solution {\npublic:\n    int squareSum(int n) {\n        int sum = 0;\n        while (n > 0) {\n            int digit = n % 10;\n            sum += digit * digit;\n            n /= 10;\n        }\n        return sum;\n    }\n\n    bool isHappy(int n) {\n        unordered_set<int> seen;\n        while (n != 1 && !seen.count(n)) {\n            seen.insert(n);\n            n = squareSum(n);\n        }\n        return n == 1;\n    }\n};",
    "time": "O(log n) per step, with few steps",
    "space": "O(1) in practice",
    "mistake": "Without the set, an unhappy number such as 4 loops forever."
  },
  "type-of-triangle": {
    "problem": "Given three sides, say \"equilateral\", \"isosceles\", \"scalene\", or \"none\" if they cannot form a triangle.",
    "input": "nums = [5, 5, 8]",
    "output": "\"isosceles\"",
    "idea": "Check whether the sides can form a triangle first, then compare how many sides are equal.",
    "steps": [
      "Sort the three sides.",
      "If the two smaller ones do not add up to more than the largest, return \"none\".",
      "Then check how many sides are equal."
    ],
    "code": "class Solution {\npublic:\n    string triangleType(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        int a = nums[0], b = nums[1], c = nums[2];\n        if (a + b <= c) return \"none\";\n        if (a == c) return \"equilateral\";\n        if (a == b || b == c) return \"isosceles\";\n        return \"scalene\";\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "Test \"can it be a triangle\" first. [1, 1, 5] has two equal sides but is not a triangle."
  },
  "ant-on-the-boundary": {
    "problem": "An ant starts on a line at 0 and moves left or right by each value. How many times does it stop on 0 again?",
    "input": "nums = [3, -3, 2, -2]",
    "output": "2",
    "idea": "Add each move to a running position and count how often it lands on 0.",
    "steps": [
      "Keep the ant's position, starting at 0.",
      "Add each move to it.",
      "Count how often the position becomes 0."
    ],
    "code": "class Solution {\npublic:\n    int returnToBoundaryCount(vector<int>& nums) {\n        int position = 0, count = 0;\n        for (int move : nums) {\n            position += move;\n            if (position == 0) count++;\n        }\n        return count;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Count only where a move ends. Passing over 0 during a move does not count."
  },
  "create-target-array-in-the-given-order": {
    "problem": "Insert nums[i] at position index[i], one at a time, pushing later elements to the right.",
    "input": "nums = [5, 7, 9], index = [0, 0, 1]",
    "output": "[7, 9, 5]",
    "idea": "Follow the statement literally: insert each value at its index and shift the rest.",
    "steps": [
      "Start with an empty vector.",
      "For each i, insert nums[i] at index[i].",
      "vector::insert shifts the rest for you."
    ],
    "code": "class Solution {\npublic:\n    vector<int> createTargetArray(vector<int>& nums, vector<int>& index) {\n        vector<int> target;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            target.insert(target.begin() + index[i], nums[i]);\n        }\n        return target;\n    }\n};",
    "time": "O(n * n)",
    "space": "O(1) extra",
    "mistake": "insert takes an iterator, so write target.begin() + index[i], not just the number."
  },
  "snake-in-matrix": {
    "problem": "A snake starts at the top-left of an n x n grid numbered row by row. Follow the commands and return its cell number.",
    "input": "n = 3, commands = [\"DOWN\", \"RIGHT\", \"RIGHT\"]",
    "output": "5",
    "idea": "Track row and column for every command, then convert to row * n + column.",
    "steps": [
      "Keep a row and a column, both starting at 0.",
      "Change one of them for each command.",
      "The cell number is row * n + col."
    ],
    "code": "class Solution {\npublic:\n    int finalPositionOfSnake(int n, vector<string>& commands) {\n        int row = 0, col = 0;\n        for (string& command : commands) {\n            if (command == \"UP\") row--;\n            else if (command == \"DOWN\") row++;\n            else if (command == \"LEFT\") col--;\n            else col++;\n        }\n        return row * n + col;\n    }\n};",
    "time": "O(number of commands)",
    "space": "O(1)",
    "mistake": "UP makes the row smaller, because row 0 is at the top."
  },
  "can-place-flowers": {
    "problem": "1 is a planted plot and 0 is empty. Flowers cannot be side by side. Can you plant n more?",
    "input": "flowerbed = [0, 0, 1, 0, 0], n = 2",
    "output": "true",
    "idea": "Plant whenever the left, current and right plots are all empty, then move on.",
    "steps": [
      "Go from left to right.",
      "Plant if this plot and both neighbours are empty.",
      "A missing neighbour at either end counts as empty."
    ],
    "code": "class Solution {\npublic:\n    bool canPlaceFlowers(vector<int>& flowerbed, int n) {\n        int size = flowerbed.size();\n        for (int i = 0; i < size; i++) {\n            bool leftFree = (i == 0 || flowerbed[i - 1] == 0);\n            bool rightFree = (i == size - 1 || flowerbed[i + 1] == 0);\n            if (flowerbed[i] == 0 && leftFree && rightFree) {\n                flowerbed[i] = 1;\n                n--;\n            }\n        }\n        return n <= 0;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Mark the plot as 1 after planting, or you will plant right next to it."
  },
  "baseball-game": {
    "problem": "Keep a score list. A number adds a score, \"+\" adds the sum of the last two, \"D\" doubles the last one, \"C\" removes it. Return the total.",
    "input": "operations = [\"4\", \"7\", \"+\", \"C\", \"D\"]",
    "output": "25",
    "idea": "Keep a list of valid scores and apply each operation exactly as described.",
    "steps": [
      "Store valid scores in a vector.",
      "Apply each operation to the end of the vector.",
      "Add everything at the end.",
      "Here: 4, 7, 11, remove 11, then 14 gives 4 + 7 + 14 = 25."
    ],
    "code": "class Solution {\npublic:\n    int calPoints(vector<string>& operations) {\n        vector<int> scores;\n        for (string& op : operations) {\n            int n = scores.size();\n            if (op == \"+\") scores.push_back(scores[n - 1] + scores[n - 2]);\n            else if (op == \"D\") scores.push_back(2 * scores[n - 1]);\n            else if (op == \"C\") scores.pop_back();\n            else scores.push_back(stoi(op));\n        }\n\n        int total = 0;\n        for (int score : scores) total += score;\n        return total;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "\"+\" and \"D\" keep the old scores and add a new one. Only \"C\" removes."
  },
  "rectangle-overlap": {
    "problem": "Two rectangles are given as [x1, y1, x2, y2] (bottom-left, top-right). Do they share any area?",
    "input": "rec1 = [0, 0, 4, 3], rec2 = [3, 1, 6, 5]",
    "output": "true",
    "idea": "It is easier to describe when they do NOT overlap, then negate that.",
    "steps": [
      "They do not overlap if one is fully to the left of the other.",
      "They also do not overlap if one is fully below the other.",
      "In every other case they overlap."
    ],
    "code": "class Solution {\npublic:\n    bool isRectangleOverlap(vector<int>& rec1, vector<int>& rec2) {\n        bool overlapX = rec1[0] < rec2[2] && rec2[0] < rec1[2];\n        bool overlapY = rec1[1] < rec2[3] && rec2[1] < rec1[3];\n        return overlapX && overlapY;\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "Touching only at an edge or corner is not an overlap, so use < and not <=."
  },
  "count-distinct-numbers-on-board": {
    "problem": "Start with n on a board. Each day, for every x on it, add every i (1 to n) with x % i == 1. How many different numbers are there after a very long time?",
    "input": "n = 6",
    "output": "5 (the numbers 2, 3, 4, 5, 6)",
    "idea": "Since n % (n - 1) is 1, every smaller number eventually appears; work out what remains.",
    "steps": [
      "x % (x - 1) is 1 for every x above 2, so x always adds x - 1.",
      "Step by step, n brings n - 1, n - 2 ... down to 2.",
      "1 never appears, because x % 1 is 0. That leaves n - 1 numbers."
    ],
    "code": "class Solution {\npublic:\n    int distinctIntegers(int n) {\n        return n == 1 ? 1 : n - 1;\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "n = 1 is special: the board keeps just the number 1."
  },
  "find-winner-on-a-tic-tac-toe-game": {
    "problem": "Moves are given in order and A plays first. Return \"A\", \"B\", \"Draw\" or \"Pending\".",
    "input": "moves = [[0,0],[1,0],[1,1],[2,0],[2,2]]",
    "output": "\"A\"",
    "idea": "Replay the moves, then check 3 rows, 3 columns and 2 diagonals.",
    "steps": [
      "Use +1 for A and -1 for B.",
      "Add it to the row, the column and the diagonals of each move.",
      "A total of 3 or -3 means that player has won.",
      "With no winner, 9 moves is a draw and fewer is pending."
    ],
    "code": "class Solution {\npublic:\n    string tictactoe(vector<vector<int>>& moves) {\n        int rows[3] = {0}, cols[3] = {0}, diagonal = 0, other = 0;\n        for (int i = 0; i < (int)moves.size(); i++) {\n            int r = moves[i][0], c = moves[i][1];\n            int player = (i % 2 == 0) ? 1 : -1;\n            rows[r] += player;\n            cols[c] += player;\n            if (r == c) diagonal += player;\n            if (r + c == 2) other += player;\n\n            if (abs(rows[r]) == 3 || abs(cols[c]) == 3 || abs(diagonal) == 3 || abs(other) == 3) {\n                return player == 1 ? \"A\" : \"B\";\n            }\n        }\n        return moves.size() == 9 ? \"Draw\" : \"Pending\";\n    }\n};",
    "time": "O(number of moves)",
    "space": "O(1)",
    "mistake": "A cell is on the second diagonal when row + col == 2."
  },
  "spiral-matrix": {
    "problem": "Read the matrix in a spiral: right, down, left, up, moving inwards.",
    "input": "matrix = [[1,2,3],[4,5,6]]",
    "output": "[1, 2, 3, 6, 5, 4]",
    "idea": "Keep four borders and move each one inwards after reading that side.",
    "steps": [
      "Read the top row and move the top border down.",
      "Read the right column and move the right border left.",
      "Read the bottom row, then the left column, in the same way.",
      "Stop when the borders cross."
    ],
    "code": "class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        vector<int> result;\n        int top = 0, bottom = (int)matrix.size() - 1;\n        int left = 0, right = (int)matrix[0].size() - 1;\n\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) result.push_back(matrix[top][c]);\n            top++;\n            for (int r = top; r <= bottom; r++) result.push_back(matrix[r][right]);\n            right--;\n            if (top <= bottom) {\n                for (int c = right; c >= left; c--) result.push_back(matrix[bottom][c]);\n                bottom--;\n            }\n            if (left <= right) {\n                for (int r = bottom; r >= top; r--) result.push_back(matrix[r][left]);\n                left++;\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(rows * cols)",
    "space": "O(1) extra",
    "mistake": "Check top <= bottom before the bottom row and left <= right before the left column, or a single row is read twice."
  },
  "rotate-image": {
    "problem": "Turn a square matrix 90 degrees clockwise in the same matrix.",
    "input": "matrix = [[1,2],[3,4]]",
    "output": "[[3,1],[4,2]]",
    "idea": "Turning clockwise is the same as swapping rows with columns and then reversing every row.",
    "steps": [
      "Swap matrix[i][j] with matrix[j][i] for j > i.",
      "Reverse every row.",
      "Try it on a 2 x 2 matrix on paper to see why it works."
    ],
    "code": "class Solution {\npublic:\n    void rotate(vector<vector<int>>& matrix) {\n        int n = matrix.size();\n        for (int i = 0; i < n; i++) {\n            for (int j = i + 1; j < n; j++) {\n                swap(matrix[i][j], matrix[j][i]);\n            }\n        }\n        for (vector<int>& row : matrix) reverse(row.begin(), row.end());\n    }\n};",
    "time": "O(n * n)",
    "space": "O(1)",
    "mistake": "Start j from i + 1. If j starts from 0, every pair is swapped twice and nothing changes."
  },
  "diagonal-traverse": {
    "problem": "Read the matrix diagonal by diagonal, going up on one and down on the next.",
    "input": "mat = [[1,2],[3,4]]",
    "output": "[1, 2, 3, 4]",
    "idea": "Cells on one diagonal share row + column; flip the direction on every other diagonal.",
    "steps": [
      "All cells on one diagonal have the same row + col.",
      "Even diagonals are read upwards: start at the lowest row and go up.",
      "Odd diagonals are read downwards: start at the highest row and go down."
    ],
    "code": "class Solution {\npublic:\n    vector<int> findDiagonalOrder(vector<vector<int>>& mat) {\n        int rows = mat.size(), cols = mat[0].size();\n        vector<int> result;\n        for (int d = 0; d < rows + cols - 1; d++) {\n            int first = max(0, d - cols + 1); // smallest row on this diagonal\n            int last = min(rows - 1, d);      // largest row on this diagonal\n            if (d % 2 == 0) {\n                for (int r = last; r >= first; r--) result.push_back(mat[r][d - r]);\n            } else {\n                for (int r = first; r <= last; r++) result.push_back(mat[r][d - r]);\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(rows * cols)",
    "space": "O(1) extra",
    "mistake": "Not every row belongs to every diagonal, so limit the row range before you loop."
  },
  "valid-sudoku": {
    "problem": "Check a partly filled 9 x 9 board: no digit may repeat in a row, a column or a 3 x 3 box.",
    "input": "a board with two 5s in the first row",
    "output": "false",
    "idea": "Check that no digit repeats in its row, its column, or its 3x3 box.",
    "steps": [
      "Keep three tables: seen in row, seen in column, seen in box.",
      "Skip empty cells ('.').",
      "If the digit is already marked in any of the three, return false; otherwise mark it."
    ],
    "code": "class Solution {\npublic:\n    bool isValidSudoku(vector<vector<char>>& board) {\n        bool inRow[9][9] = {}, inCol[9][9] = {}, inBox[9][9] = {};\n        for (int r = 0; r < 9; r++) {\n            for (int c = 0; c < 9; c++) {\n                if (board[r][c] == '.') continue;\n                int digit = board[r][c] - '1';\n                int box = (r / 3) * 3 + c / 3;\n                if (inRow[r][digit] || inCol[c][digit] || inBox[box][digit]) return false;\n                inRow[r][digit] = inCol[c][digit] = inBox[box][digit] = true;\n            }\n        }\n        return true;\n    }\n};",
    "time": "O(1), always 81 cells",
    "space": "O(1)",
    "mistake": "The box number is (row / 3) * 3 + col / 3. The board does not have to be solvable."
  },
  "angle-between-hands-of-a-clock": {
    "problem": "Return the smaller angle between the hour hand and the minute hand.",
    "input": "hour = 4, minutes = 20",
    "output": "10",
    "idea": "The minute hand moves 6 degrees a minute, the hour hand 0.5; take the smaller angle.",
    "steps": [
      "The minute hand moves 6 degrees per minute.",
      "The hour hand moves 30 degrees per hour plus 0.5 per minute.",
      "Take the difference; if it is over 180, use 360 minus it."
    ],
    "code": "class Solution {\npublic:\n    double angleClock(int hour, int minutes) {\n        double minuteAngle = minutes * 6.0;\n        double hourAngle = (hour % 12) * 30.0 + minutes * 0.5;\n        double difference = fabs(hourAngle - minuteAngle);\n        return min(difference, 360.0 - difference);\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "The hour hand also moves with the minutes. At 4:20 it is no longer exactly on 4."
  },
  "minimum-moves-to-equal-array-elements": {
    "problem": "One move adds 1 to n - 1 elements. How many moves make all elements equal?",
    "input": "nums = [2, 3, 5]",
    "output": "4",
    "idea": "Raising n - 1 elements by 1 is the same as lowering one element by 1.",
    "steps": [
      "Adding 1 to all but one element is the same as taking 1 away from that one.",
      "So bring every element down to the minimum.",
      "The answer is the sum of (value - minimum).",
      "Here: 0 + 1 + 3 = 4."
    ],
    "code": "class Solution {\npublic:\n    int minMoves(vector<int>& nums) {\n        int smallest = *min_element(nums.begin(), nums.end());\n        int moves = 0;\n        for (int value : nums) moves += value - smallest;\n        return moves;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Do not try to simulate the moves. Looking at it the other way round is the whole solution."
  },
  "integer-to-english-words": {
    "problem": "Write a non-negative number in English words.",
    "input": "num = 45016",
    "output": "\"Forty Five Thousand Sixteen\"",
    "idea": "Every group of three digits is read the same way; only the word after it (Thousand, Million, Billion) changes.",
    "steps": [
      "Write a helper that reads a number below 1000.",
      "Take the last three digits, read them and add the scale word.",
      "Put each new group in front, and skip groups that are 000."
    ],
    "code": "class Solution {\npublic:\n    string below1000(int n) {\n        static const vector<string> small = {\"\", \"One\", \"Two\", \"Three\", \"Four\", \"Five\", \"Six\",\n            \"Seven\", \"Eight\", \"Nine\", \"Ten\", \"Eleven\", \"Twelve\", \"Thirteen\", \"Fourteen\",\n            \"Fifteen\", \"Sixteen\", \"Seventeen\", \"Eighteen\", \"Nineteen\"};\n        static const vector<string> tens = {\"\", \"\", \"Twenty\", \"Thirty\", \"Forty\", \"Fifty\",\n            \"Sixty\", \"Seventy\", \"Eighty\", \"Ninety\"};\n\n        if (n == 0) return \"\";\n        if (n < 20) return \" \" + small[n];\n        if (n < 100) return \" \" + tens[n / 10] + below1000(n % 10);\n        return \" \" + small[n / 100] + \" Hundred\" + below1000(n % 100);\n    }\n\n    string numberToWords(int num) {\n        if (num == 0) return \"Zero\";\n        const vector<string> scale = {\"\", \" Thousand\", \" Million\", \" Billion\"};\n        string result;\n        for (int group = 0; num > 0; group++, num /= 1000) {\n            if (num % 1000 != 0) result = below1000(num % 1000) + scale[group] + result;\n        }\n        return result.substr(1); // drop the first space\n    }\n};",
    "time": "O(1), at most 4 groups",
    "space": "O(1)",
    "mistake": "Test 0, 1000000 and 1000010. Most mistakes are extra spaces or an extra \"Thousand\"."
  },
  "reverse-integer": {
    "problem": "Reverse the digits of an int. Return 0 if the result does not fit in an int.",
    "input": "x = -350",
    "output": "-53",
    "idea": "Take digits from the end with % 10 and check the limit before each multiplication by 10.",
    "steps": [
      "Take the last digit with x % 10 and remove it with x / 10.",
      "Before adding it, check that result * 10 will not overflow.",
      "result = result * 10 + digit."
    ],
    "code": "class Solution {\npublic:\n    int reverse(int x) {\n        int result = 0;\n        while (x != 0) {\n            int digit = x % 10;\n            x /= 10;\n            if (result > INT_MAX / 10 || result < INT_MIN / 10) return 0;\n            result = result * 10 + digit;\n        }\n        return result;\n    }\n};",
    "time": "O(log x)",
    "space": "O(1)",
    "mistake": "In C++ the remainder of a negative number is negative, so negative inputs need no special case."
  },
  "palindrome-number": {
    "problem": "Does the number read the same from left to right and from right to left?",
    "input": "x = 7337",
    "output": "true",
    "idea": "Reverse only half of the digits, so nothing can overflow.",
    "steps": [
      "Negative numbers, and numbers ending in 0 (except 0), are never palindromes.",
      "Move digits from the end of x to a reversed number until the halves meet.",
      "Compare both halves; for an odd length, drop the middle digit."
    ],
    "code": "class Solution {\npublic:\n    bool isPalindrome(int x) {\n        if (x < 0 || (x % 10 == 0 && x != 0)) return false;\n        int reversed = 0;\n        while (x > reversed) {\n            reversed = reversed * 10 + x % 10;\n            x /= 10;\n        }\n        return x == reversed || x == reversed / 10;\n    }\n};",
    "time": "O(log x)",
    "space": "O(1)",
    "mistake": "10 is the trap: it ends in 0, so check that first."
  },
  "41": {
    "problem": "Reverse an array using recursion instead of a loop.",
    "input": "arr = [1, 2, 3, 4]",
    "output": "[4, 3, 2, 1]",
    "idea": "Swap elements at left and right pointers, then recurse with l+1, r-1.",
    "steps": [
      "Swap the first and last elements.",
      "Call the function again for the part between them.",
      "Stop when the two indices meet or cross."
    ],
    "code": "class Solution {\npublic:\n    void reverseArray(vector<int>& arr, int left, int right) {\n        if (left >= right) return; // base case\n        swap(arr[left], arr[right]);\n        reverseArray(arr, left + 1, right - 1);\n    }\n};",
    "time": "O(n)",
    "space": "O(n) for the recursion stack",
    "mistake": "Write the base case first. Without it the calls never stop."
  },
  "pascals-triangle": {
    "problem": "Build the first numRows rows of Pascal's triangle.",
    "input": "numRows = 4",
    "output": "[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]",
    "idea": "Element at (r, c) is (r-1) C (c-1). Generate row in O(N).",
    "steps": [
      "Row i has i + 1 numbers; fill it with 1s.",
      "Each inner number is the sum of the two numbers above it.",
      "Add the row to the triangle."
    ],
    "code": "class Solution {\npublic:\n    vector<vector<int>> generate(int numRows) {\n        vector<vector<int>> triangle;\n        for (int i = 0; i < numRows; i++) {\n            vector<int> row(i + 1, 1);\n            for (int j = 1; j < i; j++) {\n                row[j] = triangle[i - 1][j - 1] + triangle[i - 1][j];\n            }\n            triangle.push_back(row);\n        }\n        return triangle;\n    }\n};",
    "time": "O(numRows * numRows)",
    "space": "O(1) extra",
    "mistake": "Leave the first and last number of every row as 1. Only the inside is calculated."
  },
  "set-matrix-zeroes": {
    "problem": "If a cell is 0, make its whole row and column 0, in the same matrix.",
    "input": "matrix = [[1,2],[0,4]]",
    "output": "[[0,2],[0,0]]",
    "idea": "First only mark which rows and columns contain a 0. Change the matrix in a second pass.",
    "steps": [
      "Keep one flag per row and one per column.",
      "First pass: whenever a cell is 0, set both of its flags.",
      "Second pass: make a cell 0 if its row or its column is flagged."
    ],
    "code": "class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        int rows = matrix.size(), cols = matrix[0].size();\n        vector<bool> zeroRow(rows, false), zeroCol(cols, false);\n        for (int r = 0; r < rows; r++) {\n            for (int c = 0; c < cols; c++) {\n                if (matrix[r][c] == 0) zeroRow[r] = zeroCol[c] = true;\n            }\n        }\n        for (int r = 0; r < rows; r++) {\n            for (int c = 0; c < cols; c++) {\n                if (zeroRow[r] || zeroCol[c]) matrix[r][c] = 0;\n            }\n        }\n    }\n};",
    "time": "O(rows * cols)",
    "space": "O(rows + cols)",
    "mistake": "Do not write zeros during the first pass, or the new zeros spread everywhere. O(1) space is possible by keeping the flags in the first row and column."
  },
  "string-to-integer-atoi": {
    "problem": "Read an integer from the start of a string: skip spaces, read an optional sign, then digits. Clamp to the int range.",
    "input": "s = \"  -72abc\"",
    "output": "-72",
    "idea": "Do the steps strictly in order: spaces, sign, digits, and stop at the first other character.",
    "steps": [
      "Skip spaces.",
      "Read one '+' or '-' if there is one.",
      "Build the number digit by digit in a long long.",
      "As soon as it goes past the int limit, return the limit."
    ],
    "code": "class Solution {\npublic:\n    int myAtoi(string s) {\n        int i = 0, n = s.size(), sign = 1;\n        while (i < n && s[i] == ' ') i++;\n        if (i < n && (s[i] == '+' || s[i] == '-')) {\n            if (s[i] == '-') sign = -1;\n            i++;\n        }\n\n        long long number = 0;\n        while (i < n && isdigit(s[i])) {\n            number = number * 10 + (s[i] - '0');\n            if (sign * number > INT_MAX) return INT_MAX;\n            if (sign * number < INT_MIN) return INT_MIN;\n            i++;\n        }\n        return (int)(sign * number);\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Clamp inside the loop. Very long inputs overflow even a long long."
  },
  "count-and-say": {
    "problem": "Start with \"1\". Each next term describes the one before it: \"one 1\" is \"11\", \"two 1s\" is \"21\". Return term n.",
    "input": "n = 5",
    "output": "\"111221\"",
    "idea": "Build each term from the previous one by reading its groups of equal digits.",
    "steps": [
      "Start with \"1\".",
      "Go through the current term and count each group of equal digits.",
      "Write the count and then the digit.",
      "Repeat n - 1 times."
    ],
    "code": "class Solution {\npublic:\n    string countAndSay(int n) {\n        string term = \"1\";\n        for (int step = 1; step < n; step++) {\n            string next;\n            for (int i = 0; i < (int)term.size();) {\n                int start = i;\n                while (i < (int)term.size() && term[i] == term[start]) i++;\n                next += to_string(i - start) + term[start];\n            }\n            term = next;\n        }\n        return term;\n    }\n};",
    "time": "O(length of the terms)",
    "space": "O(length of the last term)",
    "mistake": "Write the count first and the digit second."
  },
  "185": {
    "problem": "Return the first index where needle starts inside haystack, or -1, without ever moving back in haystack.",
    "input": "haystack = \"ababcab\", needle = \"abc\"",
    "output": "2",
    "idea": "Longest Prefix Suffix (LPS) array.",
    "steps": [
      "Build lps for needle: lps[i] is the length of the longest proper prefix that is also a suffix of needle[0..i].",
      "Scan haystack once and keep how many letters of needle match.",
      "On a mismatch, fall back to lps[matched - 1] instead of starting again.",
      "When all letters match, return the start."
    ],
    "code": "class Solution {\npublic:\n    int strStr(string haystack, string needle) {\n        int n = haystack.size(), m = needle.size();\n        vector<int> lps(m, 0);\n        for (int i = 1, length = 0; i < m; i++) {\n            while (length > 0 && needle[i] != needle[length]) length = lps[length - 1];\n            if (needle[i] == needle[length]) length++;\n            lps[i] = length;\n        }\n\n        for (int i = 0, matched = 0; i < n; i++) {\n            while (matched > 0 && haystack[i] != needle[matched]) matched = lps[matched - 1];\n            if (haystack[i] == needle[matched]) matched++;\n            if (matched == m) return i - m + 1;\n        }\n        return -1;\n    }\n};",
    "time": "O(n + m)",
    "space": "O(m)",
    "mistake": "On a mismatch only `matched` falls back. The haystack index never goes back."
  },
  "squares-of-a-sorted-array": {
    "problem": "The array is sorted and may have negatives. Return the squares in sorted order.",
    "input": "nums = [-6, -1, 2, 5]",
    "output": "[1, 4, 25, 36]",
    "idea": "The biggest square is always at one of the two ends.",
    "steps": [
      "The biggest square is at one of the two ends.",
      "Compare both ends and put the bigger square at the back of the answer.",
      "Move that end inwards and repeat."
    ],
    "code": "class Solution {\npublic:\n    vector<int> sortedSquares(vector<int>& nums) {\n        int left = 0, right = (int)nums.size() - 1;\n        vector<int> result(nums.size());\n        for (int place = right; place >= 0; place--) {\n            if (abs(nums[left]) > abs(nums[right])) {\n                result[place] = nums[left] * nums[left];\n                left++;\n            } else {\n                result[place] = nums[right] * nums[right];\n                right--;\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Fill the answer from the back, because you find the largest squares first."
  },
  "contains-duplicate": {
    "problem": "Does any value appear at least twice?",
    "input": "nums = [4, 9, 1, 9]",
    "output": "true",
    "idea": "A set remembers what you have already seen, so a repeat shows up immediately.",
    "steps": [
      "Go through the array with an empty set.",
      "If the value is already in the set, return true.",
      "Otherwise add it."
    ],
    "code": "class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        unordered_set<int> seen;\n        for (int value : nums) {\n            if (seen.count(value)) return true;\n            seen.insert(value);\n        }\n        return false;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Sorting and checking neighbours also works. It takes O(n log n) time but no set."
  },
  "remove-element": {
    "problem": "Remove every copy of val from the array in place. Return how many elements are left.",
    "input": "nums = [3, 8, 3, 6], val = 3",
    "output": "2, and nums starts with [8, 6]",
    "idea": "Copy only the elements you want to keep to the front.",
    "steps": [
      "Keep an index `kept` starting at 0.",
      "If the element is not val, write it at `kept` and move `kept`.",
      "Return `kept`."
    ],
    "code": "class Solution {\npublic:\n    int removeElement(vector<int>& nums, int val) {\n        int kept = 0;\n        for (int value : nums) {\n            if (value != val) nums[kept++] = value;\n        }\n        return kept;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Do not call erase() inside the loop. It is slow and it is easy to skip an element."
  },
  "find-closest-number-to-zero": {
    "problem": "Return the number closest to 0. If two are equally close, return the positive one.",
    "input": "nums = [-6, 4, -4, 9]",
    "output": "4",
    "idea": "Compare absolute values and keep the positive number on a tie.",
    "steps": [
      "Start with the first number as the best.",
      "Replace it if the new number has a smaller absolute value.",
      "On a tie, keep the larger number."
    ],
    "code": "class Solution {\npublic:\n    int findClosestNumber(vector<int>& nums) {\n        int best = nums[0];\n        for (int value : nums) {\n            if (abs(value) < abs(best) || (abs(value) == abs(best) && value > best)) {\n                best = value;\n            }\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "The tie rule is the trick. Without it you can return -4 instead of 4."
  },
  "range-sum-query-immutable": {
    "problem": "Prepare the array once so that the sum of any part, from left to right, can be answered quickly.",
    "input": "nums = [2, 5, -1, 4], sumRange(1, 3)",
    "output": "8",
    "idea": "If prefix[i] is the sum of the first i numbers, any range is one subtraction.",
    "steps": [
      "Build prefix, where prefix[i + 1] = prefix[i] + nums[i].",
      "The sum from left to right is prefix[right + 1] - prefix[left].",
      "Every question then takes one step."
    ],
    "code": "class NumArray {\n    vector<int> prefix;\n\npublic:\n    NumArray(vector<int>& nums) {\n        prefix.push_back(0);\n        for (int value : nums) prefix.push_back(prefix.back() + value);\n    }\n\n    int sumRange(int left, int right) {\n        return prefix[right + 1] - prefix[left];\n    }\n};",
    "time": "O(n) to build, O(1) per question",
    "space": "O(n)",
    "mistake": "Make prefix one longer than nums, with prefix[0] = 0. Then left = 0 needs no special case."
  },
  "find-pivot-index": {
    "problem": "Find the first index where the sum on the left equals the sum on the right, or -1.",
    "input": "nums = [2, 7, 3, 9]",
    "output": "2",
    "idea": "Right sum = total - left sum - current; stop where both sides match.",
    "steps": [
      "Find the total of the array.",
      "Keep the left sum while moving right.",
      "The right sum is total - left - nums[i]; compare the two."
    ],
    "code": "class Solution {\npublic:\n    int pivotIndex(vector<int>& nums) {\n        int total = 0, left = 0;\n        for (int value : nums) total += value;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "The pivot itself belongs to neither side."
  },
  "plus-one": {
    "problem": "The array holds the digits of a big number. Add 1 and return the digits.",
    "input": "digits = [2, 9, 9]",
    "output": "[3, 0, 0]",
    "idea": "Only 9s pass the carry on, so stop at the first digit that is not 9.",
    "steps": [
      "Start at the last digit.",
      "If it is less than 9, add 1 and return.",
      "If it is 9, make it 0 and go one place left.",
      "If every digit was 9, put a 1 in front."
    ],
    "code": "class Solution {\npublic:\n    vector<int> plusOne(vector<int>& digits) {\n        for (int i = (int)digits.size() - 1; i >= 0; i--) {\n            if (digits[i] < 9) {\n                digits[i]++;\n                return digits;\n            }\n            digits[i] = 0;\n        }\n        digits.insert(digits.begin(), 1);\n        return digits;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Test [9, 9]. The answer has one more digit than the input."
  },
  "intersection-of-two-arrays": {
    "problem": "Return the values that appear in both arrays. List each one once.",
    "input": "nums1 = [4, 9, 4], nums2 = [9, 4, 8]",
    "output": "[9, 4] in any order",
    "idea": "Put one array in a set and look up the other one in it.",
    "steps": [
      "Make a set from nums1.",
      "For each value of nums2, check whether it is in the set.",
      "If it is, add it to the answer and erase it from the set."
    ],
    "code": "class Solution {\npublic:\n    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {\n        unordered_set<int> first(nums1.begin(), nums1.end());\n        vector<int> result;\n        for (int value : nums2) {\n            if (first.count(value)) {\n                result.push_back(value);\n                first.erase(value);\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(n + m)",
    "space": "O(n)",
    "mistake": "Erasing after a match keeps each value from being added twice."
  },
  "intersection-of-two-arrays-ii": {
    "problem": "Return the common values, repeated as many times as they appear in both arrays.",
    "input": "nums1 = [1, 2, 2, 5], nums2 = [2, 2, 2]",
    "output": "[2, 2]",
    "idea": "Count the values of one array, then use the counts up with the other.",
    "steps": [
      "Count every value of nums1 in a map.",
      "For each value of nums2, check whether its count is above 0.",
      "If so, add it to the answer and reduce the count."
    ],
    "code": "class Solution {\npublic:\n    vector<int> intersect(vector<int>& nums1, vector<int>& nums2) {\n        unordered_map<int, int> count;\n        for (int value : nums1) count[value]++;\n\n        vector<int> result;\n        for (int value : nums2) {\n            if (count[value] > 0) {\n                result.push_back(value);\n                count[value]--;\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(n + m)",
    "space": "O(n)",
    "mistake": "A set is not enough here, because repeats matter."
  },
  "sort-array-by-parity": {
    "problem": "Put all even numbers before all odd numbers. The order inside each part does not matter.",
    "input": "nums = [3, 8, 5, 6]",
    "output": "[8, 6, 5, 3]",
    "idea": "Move every even number to the front in one pass.",
    "steps": [
      "Keep an index `place` for the next even number.",
      "When you meet an even number, swap it into `place`.",
      "Move `place` forward."
    ],
    "code": "class Solution {\npublic:\n    vector<int> sortArrayByParity(vector<int>& nums) {\n        int place = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (nums[i] % 2 == 0) swap(nums[i], nums[place++]);\n        }\n        return nums;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "This is the same pattern as Move Zeros. Only the condition changes."
  },
  "maximum-product-of-three-numbers": {
    "problem": "Choose three numbers with the largest product.",
    "input": "nums = [-9, -5, 1, 4]",
    "output": "180",
    "idea": "Two very negative numbers can beat two positive ones, so check both cases.",
    "steps": [
      "Sort the array.",
      "One candidate is the three largest numbers.",
      "The other is the two smallest (maybe both negative) times the largest.",
      "Return the bigger one."
    ],
    "code": "class Solution {\npublic:\n    int maximumProduct(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        int n = nums.size();\n        int threeLargest = nums[n - 1] * nums[n - 2] * nums[n - 3];\n        int twoSmallest = nums[0] * nums[1] * nums[n - 1];\n        return max(threeLargest, twoSmallest);\n    }\n};",
    "time": "O(n log n)",
    "space": "O(1) extra",
    "mistake": "Two negatives make a positive. Here -9 * -5 * 4 = 180 beats -5 * 1 * 4."
  },
  "minimum-absolute-difference": {
    "problem": "Return every pair of numbers whose difference is the smallest possible, in sorted order.",
    "input": "arr = [8, 3, 5, 10]",
    "output": "[[3, 5], [8, 10]]",
    "idea": "After sorting, the closest pairs are always neighbours.",
    "steps": [
      "Sort the array.",
      "Find the smallest difference between neighbours.",
      "Collect every neighbouring pair with that difference."
    ],
    "code": "class Solution {\npublic:\n    vector<vector<int>> minimumAbsDifference(vector<int>& arr) {\n        sort(arr.begin(), arr.end());\n        int best = INT_MAX;\n        vector<vector<int>> result;\n        for (int i = 1; i < (int)arr.size(); i++) {\n            int difference = arr[i] - arr[i - 1];\n            if (difference < best) {\n                best = difference;\n                result.clear();\n            }\n            if (difference == best) result.push_back({arr[i - 1], arr[i]});\n        }\n        return result;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(1) extra",
    "mistake": "Clear the old pairs when you find a smaller difference."
  },
  "lucky-numbers-in-a-matrix": {
    "problem": "A lucky number is the smallest in its row and the largest in its column. Return all of them.",
    "input": "matrix = [[5, 9], [7, 8]]",
    "output": "[7]",
    "idea": "Row minimums that are also column maximums.",
    "steps": [
      "For each row, find the column of its smallest value.",
      "Check whether that value is the largest in its column.",
      "If it is, add it."
    ],
    "code": "class Solution {\npublic:\n    vector<int> luckyNumbers(vector<vector<int>>& matrix) {\n        vector<int> result;\n        for (vector<int>& row : matrix) {\n            int col = min_element(row.begin(), row.end()) - row.begin();\n            bool largest = true;\n            for (vector<int>& other : matrix) {\n                if (other[col] > row[col]) largest = false;\n            }\n            if (largest) result.push_back(row[col]);\n        }\n        return result;\n    }\n};",
    "time": "O(rows * cols)",
    "space": "O(1) extra",
    "mistake": "Smallest in the ROW and largest in the COLUMN. It is easy to mix them up."
  },
  "summary-ranges": {
    "problem": "The numbers are sorted and different. Write each run of consecutive numbers as \"start->end\", or as one number.",
    "input": "nums = [1, 2, 3, 7, 9, 10]",
    "output": "[\"1->3\", \"7\", \"9->10\"]",
    "idea": "A range ends exactly where the next number is not current + 1.",
    "steps": [
      "Remember where the current range starts.",
      "Move forward while the next number is exactly one more.",
      "Write the range, then start a new one."
    ],
    "code": "class Solution {\npublic:\n    vector<string> summaryRanges(vector<int>& nums) {\n        vector<string> result;\n        int n = nums.size();\n        for (int i = 0; i < n; i++) {\n            int start = nums[i];\n            while (i + 1 < n && nums[i + 1] - 1 == nums[i]) i++;\n            if (start == nums[i]) result.push_back(to_string(start));\n            else result.push_back(to_string(start) + \"->\" + to_string(nums[i]));\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Write nums[i] - 1 == nums[i - 1] rather than nums[i - 1] + 1, which overflows at the largest int."
  },
  "pascals-triangle-ii": {
    "problem": "Return only row number rowIndex (counting from 0) of Pascal's triangle.",
    "input": "rowIndex = 4",
    "output": "[1, 4, 6, 4, 1]",
    "idea": "One row is enough: update it from right to left so that the old values are still there when you need them.",
    "steps": [
      "Start with a row of 1s.",
      "For each new row, go from right to left.",
      "Add the value on the left to each inner number."
    ],
    "code": "class Solution {\npublic:\n    vector<int> getRow(int rowIndex) {\n        vector<int> row(rowIndex + 1, 1);\n        for (int i = 2; i <= rowIndex; i++) {\n            for (int j = i - 1; j >= 1; j--) {\n                row[j] += row[j - 1];\n            }\n        }\n        return row;\n    }\n};",
    "time": "O(rowIndex * rowIndex)",
    "space": "O(rowIndex)",
    "mistake": "Go right to left. Left to right uses numbers that are already changed."
  },
  "product-of-array-except-self": {
    "problem": "For each index, return the product of all the other numbers, without using division.",
    "input": "nums = [2, 3, 5]",
    "output": "[15, 10, 6]",
    "idea": "The answer at i is (product of everything on the left) * (product of everything on the right).",
    "steps": [
      "First pass, left to right: store the product of the numbers before i.",
      "Second pass, right to left: multiply by the product of the numbers after i.",
      "Keep that right product in one variable."
    ],
    "code": "class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        int n = nums.size();\n        vector<int> result(n, 1);\n\n        int left = 1;\n        for (int i = 0; i < n; i++) {\n            result[i] = left;\n            left *= nums[i];\n        }\n\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            result[i] *= right;\n            right *= nums[i];\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Write the answer first and update the running product after it, or the number itself gets included."
  },
  "h-index": {
    "problem": "Find the largest h such that at least h papers have h or more citations each.",
    "input": "citations = [6, 2, 5, 1, 4]",
    "output": "3",
    "idea": "After sorting from high to low, the paper at index i has i others that are at least as good.",
    "steps": [
      "Sort from largest to smallest.",
      "While the paper at index h has at least h + 1 citations, increase h.",
      "Stop at the first paper that fails."
    ],
    "code": "class Solution {\npublic:\n    int hIndex(vector<int>& citations) {\n        sort(citations.rbegin(), citations.rend());\n        int h = 0;\n        while (h < (int)citations.size() && citations[h] >= h + 1) h++;\n        return h;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(1) extra",
    "mistake": "Compare with h + 1, because index 0 is the first paper."
  },
  "increasing-triplet-subsequence": {
    "problem": "Are there three numbers, in order from left to right, where each is larger than the one before?",
    "input": "nums = [6, 2, 7, 1, 8]",
    "output": "true (6, 7, 8)",
    "idea": "Keep the smallest possible first and second numbers. Anything bigger than both completes the triple.",
    "steps": [
      "Keep `first` and `second` as large as possible at the start.",
      "value <= first: update first.",
      "Else value <= second: update second.",
      "Otherwise you have found the third number."
    ],
    "code": "class Solution {\npublic:\n    bool increasingTriplet(vector<int>& nums) {\n        int first = INT_MAX, second = INT_MAX;\n        for (int value : nums) {\n            if (value <= first) first = value;\n            else if (value <= second) second = value;\n            else return true;\n        }\n        return false;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Use <=, or equal numbers are counted as increasing."
  },
  "length-of-last-word": {
    "problem": "Return the length of the last word. There may be spaces after it.",
    "input": "s = \"learn to code  \"",
    "output": "4",
    "idea": "Start from the end. You never need to look at the other words.",
    "steps": [
      "Skip the spaces at the end.",
      "Count letters until the next space or the start of the string.",
      "Return the count."
    ],
    "code": "class Solution {\npublic:\n    int lengthOfLastWord(string s) {\n        int i = (int)s.size() - 1, length = 0;\n        while (i >= 0 && s[i] == ' ') i--;\n        while (i >= 0 && s[i] != ' ') {\n            length++;\n            i--;\n        }\n        return length;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Check i >= 0 before reading s[i]."
  },
  "defanging-an-ip-address": {
    "problem": "Replace every \".\" in the address with \"[.]\".",
    "input": "address = \"10.0.4.1\"",
    "output": "\"10[.]0[.]4[.]1\"",
    "idea": "Build a new string and write [.] whenever you meet a dot.",
    "steps": [
      "Start with an empty string.",
      "Go through the address one character at a time.",
      "Add \"[.]\" for a dot and the character itself otherwise."
    ],
    "code": "class Solution {\npublic:\n    string defangIPaddr(string address) {\n        string result;\n        for (char c : address) {\n            if (c == '.') result += \"[.]\";\n            else result += c;\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Build a new string. Inserting into the string while looping over it is confusing."
  },
  "percentage-of-letter-in-string": {
    "problem": "What percentage of the characters equal the given letter? Round down.",
    "input": "s = \"banana\", letter = 'a'",
    "output": "50",
    "idea": "Count the letter, multiply by 100 first, then divide.",
    "steps": [
      "Count how often the letter appears.",
      "Multiply the count by 100.",
      "Divide by the length of the string."
    ],
    "code": "class Solution {\npublic:\n    int percentageLetter(string s, char letter) {\n        int count = 0;\n        for (char c : s) {\n            if (c == letter) count++;\n        }\n        return count * 100 / (int)s.size();\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Multiply before dividing. In integer division 3 / 6 is 0."
  },
  "maximum-number-of-words-found-in-sentences": {
    "problem": "Return the largest number of words in any one sentence.",
    "input": "sentences = [\"we code\", \"practice every single day\"]",
    "output": "4",
    "idea": "Words = spaces + 1; keep the largest.",
    "steps": [
      "In each sentence, count the spaces.",
      "Words = spaces + 1.",
      "Keep the largest."
    ],
    "code": "class Solution {\npublic:\n    int mostWordsFound(vector<string>& sentences) {\n        int best = 0;\n        for (string& sentence : sentences) {\n            int words = 1;\n            for (char c : sentence) {\n                if (c == ' ') words++;\n            }\n            best = max(best, words);\n        }\n        return best;\n    }\n};",
    "time": "O(total characters)",
    "space": "O(1)",
    "mistake": "This works because words are separated by exactly one space."
  },
  "reverse-vowels-of-a-string": {
    "problem": "Reverse only the vowels. Every other letter stays where it is.",
    "input": "s = \"computer\"",
    "output": "\"cemputor\"",
    "idea": "The same as reversing a string, but each index jumps over letters that are not vowels.",
    "steps": [
      "Put one index at each end.",
      "Move each one until it stands on a vowel.",
      "Swap them and move both inwards."
    ],
    "code": "class Solution {\npublic:\n    bool isVowel(char c) {\n        return string(\"aeiouAEIOU\").find(c) != string::npos;\n    }\n\n    string reverseVowels(string s) {\n        int left = 0, right = (int)s.size() - 1;\n        while (left < right) {\n            while (left < right && !isVowel(s[left])) left++;\n            while (left < right && !isVowel(s[right])) right--;\n            swap(s[left], s[right]);\n            left++;\n            right--;\n        }\n        return s;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Capital vowels count too."
  },
  "reverse-string-ii": {
    "problem": "Take blocks of 2k characters and reverse only the first k characters of each block.",
    "input": "s = \"abcdefg\", k = 2",
    "output": "\"bacdfeg\"",
    "idea": "Jump 2k at a time and reverse only the first k of each block.",
    "steps": [
      "Jump through the string in steps of 2k.",
      "Reverse from i to i + k.",
      "If fewer than k characters are left, reverse all of them."
    ],
    "code": "class Solution {\npublic:\n    string reverseStr(string s, int k) {\n        int n = s.size();\n        for (int i = 0; i < n; i += 2 * k) {\n            reverse(s.begin() + i, s.begin() + min(i + k, n));\n        }\n        return s;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Use min(i + k, n) for the end, or you go past the string."
  },
  "excel-sheet-column-number": {
    "problem": "Convert an Excel column name to its number: A = 1, Z = 26, AA = 27.",
    "input": "columnTitle = \"BC\"",
    "output": "55",
    "idea": "Read it like a normal number, but in base 26 with letters worth 1 to 26.",
    "steps": [
      "Start with 0.",
      "For each letter, multiply the result by 26.",
      "Add the letter's value (A = 1)."
    ],
    "code": "class Solution {\npublic:\n    int titleToNumber(string columnTitle) {\n        int result = 0;\n        for (char c : columnTitle) {\n            result = result * 26 + (c - 'A' + 1);\n        }\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "A is 1 and not 0, so use c - 'A' + 1."
  },
  "excel-sheet-column-title": {
    "problem": "Convert a column number to its Excel name: 1 = A, 26 = Z, 27 = AA.",
    "input": "columnNumber = 55",
    "output": "\"BC\"",
    "idea": "Like converting to base 26, but there is no digit 0, so subtract 1 before each step.",
    "steps": [
      "Subtract 1 from the number.",
      "The remainder % 26 gives the last letter.",
      "Divide by 26 and repeat until it is 0.",
      "Reverse the letters."
    ],
    "code": "class Solution {\npublic:\n    string convertToTitle(int columnNumber) {\n        string result;\n        while (columnNumber > 0) {\n            columnNumber--; // A is 1, not 0\n            result += char('A' + columnNumber % 26);\n            columnNumber /= 26;\n        }\n        reverse(result.begin(), result.end());\n        return result;\n    }\n};",
    "time": "O(log n)",
    "space": "O(1) extra",
    "mistake": "Test 26. Without the \"minus 1\" step you get a wrong letter instead of Z."
  },
  "word-pattern": {
    "problem": "Does each letter of the pattern match exactly one word, and each word exactly one letter?",
    "input": "pattern = \"abba\", s = \"red blue blue red\"",
    "output": "true",
    "idea": "You need a match in both directions, so keep two maps.",
    "steps": [
      "Read the words one by one along with the pattern letters.",
      "If a letter or a word was used before, it must have the same partner.",
      "The number of words must equal the number of letters."
    ],
    "code": "class Solution {\npublic:\n    bool wordPattern(string pattern, string s) {\n        unordered_map<char, string> toWord;\n        unordered_map<string, char> toLetter;\n        stringstream words(s);\n        string word;\n        int i = 0, n = pattern.size();\n        while (words >> word) {\n            if (i == n) return false; // more words than letters\n            char c = pattern[i++];\n            if (toWord.count(c) && toWord[c] != word) return false;\n            if (toLetter.count(word) && toLetter[word] != c) return false;\n            toWord[c] = word;\n            toLetter[word] = c;\n        }\n        return i == n;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Check words -> letters too. \"ab\" with \"dog dog\" must be false."
  },
  "find-the-index-of-the-first-occurrence-in-a-string": {
    "problem": "Return the first index where needle starts inside haystack, or -1.",
    "input": "haystack = \"practice\", needle = \"act\"",
    "output": "2",
    "idea": "Try every starting place and compare letter by letter. KMP makes this faster, but learn this version first.",
    "steps": [
      "Try each start from 0 to n - m.",
      "Compare the letters one by one.",
      "If all m letters match, return the start."
    ],
    "code": "class Solution {\npublic:\n    int strStr(string haystack, string needle) {\n        int n = haystack.size(), m = needle.size();\n        for (int start = 0; start + m <= n; start++) {\n            int matched = 0;\n            while (matched < m && haystack[start + matched] == needle[matched]) matched++;\n            if (matched == m) return start;\n        }\n        return -1;\n    }\n};",
    "time": "O(n * m)",
    "space": "O(1)",
    "mistake": "Stop at n - m. After that, needle no longer fits."
  },
  "sort-the-people": {
    "problem": "Return the names ordered from the tallest person to the shortest.",
    "input": "names = [\"Ravi\", \"Anu\", \"Sam\"], heights = [170, 182, 165]",
    "output": "[\"Anu\", \"Ravi\", \"Sam\"]",
    "idea": "Keep each name attached to its height while sorting.",
    "steps": [
      "Put each (height, name) in a pair.",
      "Sort the pairs from largest to smallest.",
      "Take out the names."
    ],
    "code": "class Solution {\npublic:\n    vector<string> sortPeople(vector<string>& names, vector<int>& heights) {\n        vector<pair<int, string>> people;\n        for (int i = 0; i < (int)names.size(); i++) {\n            people.push_back({heights[i], names[i]});\n        }\n        sort(people.rbegin(), people.rend());\n\n        vector<string> result;\n        for (auto& person : people) result.push_back(person.second);\n        return result;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(n)",
    "mistake": "A pair is sorted by its first value, so put the height first."
  },
  "buddy-strings": {
    "problem": "Can you swap exactly two letters of s to get goal?",
    "input": "s = \"code\", goal = \"cedo\"",
    "output": "true",
    "idea": "Exactly two mismatches that cross-match, or equal strings with a repeated letter.",
    "steps": [
      "The lengths must match.",
      "If the strings are equal, you need a repeated letter to swap with itself.",
      "Otherwise there must be exactly two different positions, and they must cross-match."
    ],
    "code": "class Solution {\npublic:\n    bool buddyStrings(string s, string goal) {\n        if (s.size() != goal.size()) return false;\n        if (s == goal) {\n            set<char> letters(s.begin(), s.end());\n            return letters.size() < s.size(); // some letter repeats\n        }\n\n        vector<int> different;\n        for (int i = 0; i < (int)s.size(); i++) {\n            if (s[i] != goal[i]) different.push_back(i);\n        }\n        return different.size() == 2\n            && s[different[0]] == goal[different[1]]\n            && s[different[1]] == goal[different[0]];\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "The swap must happen. \"ab\" and \"ab\" is false, but \"aa\" and \"aa\" is true."
  },
  "minimum-changes-to-make-alternating-binary-string": {
    "problem": "Fewest characters to change so that no two neighbours are equal.",
    "input": "s = \"1101\"",
    "output": "1",
    "idea": "Compare with 0101...; the other pattern needs n minus that many changes.",
    "steps": [
      "Only two results are possible: 0101... and 1010...",
      "Count the changes needed for 0101...",
      "The other pattern needs n minus that many; return the smaller."
    ],
    "code": "class Solution {\npublic:\n    int minOperations(string s) {\n        int changes = 0, n = s.size();\n        for (int i = 0; i < n; i++) {\n            if (s[i] - '0' != i % 2) changes++;\n        }\n        return min(changes, n - changes);\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Position i of 0101... should be '0' when i is even and '1' when i is odd."
  },
  "check-if-binary-string-has-at-most-one-segment-of-ones": {
    "problem": "The string starts with 1. Are all its 1s together in one block?",
    "input": "s = \"1101\"",
    "output": "false",
    "idea": "Once the ones stop, they must never start again.",
    "steps": [
      "The string starts inside a block of 1s.",
      "Once a 0 appears, that block is over.",
      "A second block would show up as \"01\" somewhere."
    ],
    "code": "class Solution {\npublic:\n    bool checkOnesSegment(string s) {\n        return s.find(\"01\") == string::npos;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "This works because the string always starts with 1."
  },
  "count-vowel-substrings-of-a-string": {
    "problem": "Count the substrings that contain only vowels and have all five vowels at least once.",
    "input": "word = \"aeioub\"",
    "output": "1",
    "idea": "Start at every index, stop at a consonant, count when all five vowels are present.",
    "steps": [
      "Start a substring at every index.",
      "Extend it to the right and stop at the first consonant.",
      "Keep the vowels in a set; when it has 5, count this substring."
    ],
    "code": "class Solution {\npublic:\n    int countVowelSubstrings(string word) {\n        int total = 0;\n        for (int start = 0; start < (int)word.size(); start++) {\n            set<char> vowels;\n            for (int end = start; end < (int)word.size(); end++) {\n                char c = word[end];\n                if (c != 'a' && c != 'e' && c != 'i' && c != 'o' && c != 'u') break;\n                vowels.insert(c);\n                if (vowels.size() == 5) total++;\n            }\n        }\n        return total;\n    }\n};",
    "time": "O(n * n)",
    "space": "O(1)",
    "mistake": "Keep extending after you reach 5 vowels. \"aeiouu\" has 2 valid substrings."
  },
  "add-binary": {
    "problem": "Add two binary numbers given as strings.",
    "input": "a = \"110\", b = \"11\"",
    "output": "\"1001\"",
    "idea": "Add from the right with a carry, the same as normal addition but in base 2.",
    "steps": [
      "Start from the last digit of both strings with carry = 0.",
      "sum = both digits + carry; write sum % 2 and carry sum / 2.",
      "Continue until both strings and the carry are finished, then reverse."
    ],
    "code": "class Solution {\npublic:\n    string addBinary(string a, string b) {\n        int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;\n        string result;\n        while (i >= 0 || j >= 0 || carry > 0) {\n            int sum = carry;\n            if (i >= 0) sum += a[i--] - '0';\n            if (j >= 0) sum += b[j--] - '0';\n            result += char('0' + sum % 2);\n            carry = sum / 2;\n        }\n        reverse(result.begin(), result.end());\n        return result;\n    }\n};",
    "time": "O(max(n, m))",
    "space": "O(max(n, m))",
    "mistake": "Do not convert to int. The strings can be thousands of digits long."
  },
  "integer-to-roman": {
    "problem": "Convert a number from 1 to 3999 to a Roman numeral.",
    "input": "num = 1948",
    "output": "\"MCMXLVIII\"",
    "idea": "Always take the biggest symbol that still fits. Treat 900, 400, 90, 40, 9 and 4 as symbols too.",
    "steps": [
      "List the values from largest to smallest with their symbols.",
      "While the number is at least the value, add the symbol and subtract the value.",
      "Move to the next value."
    ],
    "code": "class Solution {\npublic:\n    string intToRoman(int num) {\n        vector<pair<int, string>> table = {\n            {1000, \"M\"}, {900, \"CM\"}, {500, \"D\"}, {400, \"CD\"}, {100, \"C\"}, {90, \"XC\"},\n            {50, \"L\"}, {40, \"XL\"}, {10, \"X\"}, {9, \"IX\"}, {5, \"V\"}, {4, \"IV\"}, {1, \"I\"}};\n        string result;\n        for (auto& item : table) {\n            while (num >= item.first) {\n                result += item.second;\n                num -= item.first;\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "Putting CM, CD, XC, XL, IX and IV in the table removes every special case."
  },
  "compare-version-numbers": {
    "problem": "Compare two versions such as \"1.10\" and \"1.9\" part by part. Return -1, 0 or 1.",
    "input": "version1 = \"1.10\", version2 = \"1.9\"",
    "output": "1",
    "idea": "Each part between the dots is a number, so compare numbers and not text.",
    "steps": [
      "Read the next number from each version up to the dot.",
      "A missing part counts as 0.",
      "Return as soon as two parts differ."
    ],
    "code": "class Solution {\npublic:\n    int compareVersion(string version1, string version2) {\n        int i = 0, j = 0, n = version1.size(), m = version2.size();\n        while (i < n || j < m) {\n            int a = 0, b = 0;\n            while (i < n && version1[i] != '.') a = a * 10 + (version1[i++] - '0');\n            while (j < m && version2[j] != '.') b = b * 10 + (version2[j++] - '0');\n            if (a != b) return a < b ? -1 : 1;\n            i++; // skip the dot\n            j++;\n        }\n        return 0;\n    }\n};",
    "time": "O(n + m)",
    "space": "O(1)",
    "mistake": "\"1.0\" and \"1\" are equal, and \"01\" equals \"1\"."
  },
  "multiply-strings": {
    "problem": "Multiply two big numbers given as strings, without converting them to int.",
    "input": "num1 = \"24\", num2 = \"15\"",
    "output": "\"360\"",
    "idea": "Do it as on paper: digit i times digit j lands in places i + j and i + j + 1.",
    "steps": [
      "Make an array of n + m zeros for the digits.",
      "Multiply every pair of digits from right to left and add to place i + j + 1.",
      "Carry the tens into place i + j.",
      "Skip leading zeros when you build the answer."
    ],
    "code": "class Solution {\npublic:\n    string multiply(string num1, string num2) {\n        if (num1 == \"0\" || num2 == \"0\") return \"0\";\n        int n = num1.size(), m = num2.size();\n        vector<int> digits(n + m, 0);\n        for (int i = n - 1; i >= 0; i--) {\n            for (int j = m - 1; j >= 0; j--) {\n                int sum = (num1[i] - '0') * (num2[j] - '0') + digits[i + j + 1];\n                digits[i + j + 1] = sum % 10;\n                digits[i + j] += sum / 10;\n            }\n        }\n\n        string result;\n        for (int d : digits) {\n            if (result.empty() && d == 0) continue; // leading zero\n            result += char('0' + d);\n        }\n        return result;\n    }\n};",
    "time": "O(n * m)",
    "space": "O(n + m)",
    "mistake": "Handle \"0\" at the start, or the answer becomes an empty string."
  },
  "nim-game": {
    "problem": "Two players take 1 to 3 stones in turn and the one who takes the last stone wins. You go first. Can you win?",
    "input": "n = 7",
    "output": "true",
    "idea": "If you always leave a multiple of 4, the other player can never win.",
    "steps": [
      "With 1, 2 or 3 stones you win at once.",
      "With 4 stones, whatever you take leaves 1 to 3 for the other player, so you lose.",
      "The same pattern repeats every 4 stones."
    ],
    "code": "class Solution {\npublic:\n    bool canWinNim(int n) {\n        return n % 4 != 0;\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "No simulation is needed. You lose only when n is divisible by 4."
  },
  "final-value-of-variable-after-performing-operations": {
    "problem": "x starts at 0. Each operation is \"++X\", \"X++\", \"--X\" or \"X--\". Return the final x.",
    "input": "operations = [\"++X\", \"X--\", \"X++\"]",
    "output": "1",
    "idea": "The middle character alone tells you plus or minus.",
    "steps": [
      "Look at the middle character of each operation.",
      "It is always '+' or '-'.",
      "Add or subtract 1."
    ],
    "code": "class Solution {\npublic:\n    int finalValueAfterOperations(vector<string>& operations) {\n        int x = 0;\n        for (string& op : operations) {\n            if (op[1] == '+') x++;\n            else x--;\n        }\n        return x;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "op[1] is '+' or '-' in all four forms, so one check is enough."
  },
  "alternating-digit-sum": {
    "problem": "Add and subtract the digits in turn. The leftmost digit gets a plus.",
    "input": "n = 4825",
    "output": "-7 (4 - 8 + 2 - 5)",
    "idea": "The leftmost digit is positive and the signs flip after that.",
    "steps": [
      "Turn the number into a string so that you can start from the left.",
      "Keep a sign that starts at +1.",
      "Add sign * digit and flip the sign each time."
    ],
    "code": "class Solution {\npublic:\n    int alternateDigitSum(int n) {\n        int sum = 0, sign = 1;\n        for (char c : to_string(n)) {\n            sum += sign * (c - '0');\n            sign = -sign;\n        }\n        return sum;\n    }\n};",
    "time": "O(number of digits)",
    "space": "O(number of digits)",
    "mistake": "Starting from the right with % 10 gives the wrong sign when the number of digits is even."
  },
  "average-value-of-even-numbers-that-are-divisible-by-three": {
    "problem": "Find the average of the numbers that are even and divisible by 3. Round down. Return 0 if there are none.",
    "input": "nums = [6, 9, 12, 4]",
    "output": "9",
    "idea": "Even and divisible by 3 just means divisible by 6.",
    "steps": [
      "Even and divisible by 3 means divisible by 6.",
      "Add those numbers and count them.",
      "Divide the sum by the count."
    ],
    "code": "class Solution {\npublic:\n    int averageValue(vector<int>& nums) {\n        int sum = 0, count = 0;\n        for (int value : nums) {\n            if (value % 6 == 0) {\n                sum += value;\n                count++;\n            }\n        }\n        return count == 0 ? 0 : sum / count;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Return 0 when the count is 0. Dividing by zero crashes the program."
  },
  "find-n-unique-integers-sum-up-to-zero": {
    "problem": "Return any n different integers that add up to 0.",
    "input": "n = 5",
    "output": "[1, -1, 2, -2, 0]",
    "idea": "Use pairs like 1 and -1, and add 0 when n is odd.",
    "steps": [
      "Add pairs: 1 and -1, 2 and -2, and so on.",
      "Each pair adds up to 0.",
      "If n is odd, add one 0."
    ],
    "code": "class Solution {\npublic:\n    vector<int> sumZero(int n) {\n        vector<int> result;\n        for (int i = 1; i <= n / 2; i++) {\n            result.push_back(i);\n            result.push_back(-i);\n        }\n        if (n % 2 == 1) result.push_back(0);\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(1) extra",
    "mistake": "Many answers are correct. Pick the easiest one to build."
  },
  "count-tested-devices-after-test-operations": {
    "problem": "Test the devices in order. If a battery is above 0, that device is tested and every later battery drops by 1. How many are tested?",
    "input": "batteryPercentages = [2, 1, 3, 0, 4]",
    "output": "3",
    "idea": "You do not need to change the array: compare each battery with the count so far.",
    "steps": [
      "Keep the number of tested devices so far.",
      "The real battery of device i is its value minus that number.",
      "If it is still above 0, count this device too."
    ],
    "code": "class Solution {\npublic:\n    int countTestedDevices(vector<int>& batteryPercentages) {\n        int tested = 0;\n        for (int battery : batteryPercentages) {\n            if (battery - tested > 0) tested++;\n        }\n        return tested;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "You do not need to change the array. The count already tells you how much every later battery has dropped."
  },
  "distribute-elements-into-two-arrays-i": {
    "problem": "The first number goes to arr1 and the second to arr2. Each next one goes to arr1 if arr1's last number is larger, otherwise to arr2. Return arr1 followed by arr2.",
    "input": "nums = [4, 2, 6, 3]",
    "output": "[4, 6, 3, 2]",
    "idea": "Follow the rule: compare the last elements of both arrays.",
    "steps": [
      "Put nums[0] and nums[1] in the two arrays.",
      "For each next number, compare the last numbers of both arrays.",
      "At the end, add arr2 behind arr1."
    ],
    "code": "class Solution {\npublic:\n    vector<int> resultArray(vector<int>& nums) {\n        vector<int> arr1 = {nums[0]}, arr2 = {nums[1]};\n        for (int i = 2; i < (int)nums.size(); i++) {\n            if (arr1.back() > arr2.back()) arr1.push_back(nums[i]);\n            else arr2.push_back(nums[i]);\n        }\n        arr1.insert(arr1.end(), arr2.begin(), arr2.end());\n        return arr1;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Compare arr1.back() with arr2.back(), not with the new number."
  },
  "find-the-array-concatenation-value": {
    "problem": "Join the first and last numbers as text (12 and 5 become 125), add the result to a total and remove both. A single middle number is added as it is.",
    "input": "nums = [12, 7, 5]",
    "output": "132",
    "idea": "Join the first and last numbers as text, move inwards, and add the middle one.",
    "steps": [
      "Put one index at each end.",
      "Join both numbers as strings and convert back.",
      "Move inwards; if both indices meet, add that number alone."
    ],
    "code": "class Solution {\npublic:\n    long long findTheArrayConcVal(vector<int>& nums) {\n        long long total = 0;\n        int left = 0, right = (int)nums.size() - 1;\n        while (left < right) {\n            total += stoll(to_string(nums[left]) + to_string(nums[right]));\n            left++;\n            right--;\n        }\n        if (left == right) total += nums[left];\n        return total;\n    }\n};",
    "time": "O(n * digits)",
    "space": "O(1)",
    "mistake": "Use long long. The total can be larger than an int."
  },
  "calculate-amount-paid-in-taxes": {
    "problem": "Each bracket is [upper, percent]. The part of the income inside a bracket is taxed at its percent. Return the total tax.",
    "input": "brackets = [[4, 25], [10, 10]], income = 8",
    "output": "1.4",
    "idea": "Tax only the part of the income that falls inside each bracket.",
    "steps": [
      "Remember the upper limit of the previous bracket.",
      "The taxed part is min(income, upper) - previous.",
      "Add part * percent / 100 and stop when the income is used up."
    ],
    "code": "class Solution {\npublic:\n    double calculateTax(vector<vector<int>>& brackets, int income) {\n        double tax = 0;\n        int previous = 0;\n        for (vector<int>& bracket : brackets) {\n            if (income <= previous) break;\n            int part = min(income, bracket[0]) - previous;\n            tax += part * bracket[1] / 100.0;\n            previous = bracket[0];\n        }\n        return tax;\n    }\n};",
    "time": "O(number of brackets)",
    "space": "O(1)",
    "mistake": "Tax only the part inside each bracket, not the full income. Here: 4 * 25% + 4 * 10% = 1.4."
  },
  "day-of-the-week": {
    "problem": "Return the name of the weekday for a date between 1971 and 2100.",
    "input": "day = 26, month = 1, year = 2026",
    "output": "\"Monday\"",
    "idea": "Count the days from a date you already know, then take % 7.",
    "steps": [
      "1 January 1971 was a Friday.",
      "Count the days from then: whole years, whole months, then days.",
      "Use the count % 7 to pick the name."
    ],
    "code": "class Solution {\npublic:\n    bool isLeap(int year) {\n        return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;\n    }\n\n    string dayOfTheWeek(int day, int month, int year) {\n        vector<string> names = {\"Friday\", \"Saturday\", \"Sunday\", \"Monday\",\n                                \"Tuesday\", \"Wednesday\", \"Thursday\"};\n        vector<int> monthDays = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};\n        if (isLeap(year)) monthDays[1] = 29;\n\n        int days = day - 1;\n        for (int y = 1971; y < year; y++) days += isLeap(y) ? 366 : 365;\n        for (int m = 1; m < month; m++) days += monthDays[m - 1];\n        return names[days % 7];\n    }\n};",
    "time": "O(year - 1971)",
    "space": "O(1)",
    "mistake": "Leap year: divisible by 4, but not by 100 unless also by 400. February then has 29 days."
  },
  "zigzag-conversion": {
    "problem": "Write the text in a zigzag over numRows rows, then read it row by row.",
    "input": "s = \"ABCDEFG\", numRows = 3",
    "output": "\"AEBDFCG\"",
    "idea": "You do not need a grid. Just know which row each letter falls in.",
    "steps": [
      "Keep one string per row.",
      "Add each letter to the current row.",
      "Change direction at the top and bottom rows.",
      "Join the rows."
    ],
    "code": "class Solution {\npublic:\n    string convert(string s, int numRows) {\n        if (numRows == 1) return s;\n        vector<string> rows(numRows);\n        int row = 0, step = 1;\n        for (char c : s) {\n            rows[row] += c;\n            if (row == 0) step = 1;\n            if (row == numRows - 1) step = -1;\n            row += step;\n        }\n\n        string result;\n        for (string& r : rows) result += r;\n        return result;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "With 1 row there is no direction to change, so return s at once."
  },
  "spiral-matrix-ii": {
    "problem": "Fill an n x n matrix with 1 to n * n in a spiral.",
    "input": "n = 3",
    "output": "[[1,2,3],[8,9,4],[7,6,5]]",
    "idea": "The same four borders as Spiral Matrix, but you write numbers instead of reading them.",
    "steps": [
      "Keep the top, bottom, left and right borders.",
      "Fill the top row, right column, bottom row and left column.",
      "Move each border inwards after its side is filled."
    ],
    "code": "class Solution {\npublic:\n    vector<vector<int>> generateMatrix(int n) {\n        vector<vector<int>> matrix(n, vector<int>(n));\n        int top = 0, bottom = n - 1, left = 0, right = n - 1, value = 1;\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) matrix[top][c] = value++;\n            top++;\n            for (int r = top; r <= bottom; r++) matrix[r][right] = value++;\n            right--;\n            for (int c = right; c >= left; c--) matrix[bottom][c] = value++;\n            bottom--;\n            for (int r = bottom; r >= top; r--) matrix[r][left] = value++;\n            left++;\n        }\n        return matrix;\n    }\n};",
    "time": "O(n * n)",
    "space": "O(1) extra",
    "mistake": "The matrix is square, so the extra checks from Spiral Matrix are not needed."
  },
  "game-of-life": {
    "problem": "Every cell is live (1) or dead (0). A live cell with 2 or 3 live neighbours survives, and a dead cell with exactly 3 becomes live. Update the board in place.",
    "input": "board = [[1,1],[1,0]]",
    "output": "[[1,1],[1,1]]",
    "idea": "All cells change at the same time, so keep the old value and store the new one next to it.",
    "steps": [
      "Count the live neighbours of each cell with value % 2, which is the old state.",
      "If the cell will be live, add 2 to it.",
      "At the end, divide every cell by 2 to keep only the new state."
    ],
    "code": "class Solution {\npublic:\n    void gameOfLife(vector<vector<int>>& board) {\n        int rows = board.size(), cols = board[0].size();\n        for (int r = 0; r < rows; r++) {\n            for (int c = 0; c < cols; c++) {\n                int live = 0;\n                for (int i = max(0, r - 1); i <= min(rows - 1, r + 1); i++) {\n                    for (int j = max(0, c - 1); j <= min(cols - 1, c + 1); j++) {\n                        if (i != r || j != c) live += board[i][j] % 2;\n                    }\n                }\n                if (live == 3 || (live == 2 && board[r][c] == 1)) board[r][c] += 2;\n            }\n        }\n        for (auto& row : board) {\n            for (int& cell : row) cell /= 2;\n        }\n    }\n};",
    "time": "O(rows * cols)",
    "space": "O(1)",
    "mistake": "Do not overwrite a cell with its new value straight away. Its neighbours still need the old one."
  },
  "bulls-and-cows": {
    "problem": "A bull is a right digit in the right place. A cow is a right digit in the wrong place. Return a hint like \"1A2B\".",
    "input": "secret = \"4271\", guess = \"1234\"",
    "output": "\"1A2B\"",
    "idea": "Count the bulls first. The digits left over in both numbers give the cows.",
    "steps": [
      "Same digit at the same place: one more bull.",
      "Otherwise count that digit separately for the secret and for the guess.",
      "For each digit 0 to 9, cows += the smaller of the two counts."
    ],
    "code": "class Solution {\npublic:\n    string getHint(string secret, string guess) {\n        int bulls = 0, cows = 0;\n        int inSecret[10] = {0}, inGuess[10] = {0};\n        for (int i = 0; i < (int)secret.size(); i++) {\n            if (secret[i] == guess[i]) {\n                bulls++;\n            } else {\n                inSecret[secret[i] - '0']++;\n                inGuess[guess[i] - '0']++;\n            }\n        }\n        for (int d = 0; d < 10; d++) cows += min(inSecret[d], inGuess[d]);\n        return to_string(bulls) + \"A\" + to_string(cows) + \"B\";\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Do not count bulls again as cows, and use the smaller count when a digit repeats."
  },
  "bulb-switcher": {
    "problem": "n bulbs start off. In round i you switch every i-th bulb. How many are on after n rounds?",
    "input": "n = 10",
    "output": "3",
    "idea": "Bulb k is switched once for each of its divisors. Only perfect squares have an odd number of divisors.",
    "steps": [
      "Divisors come in pairs, such as 2 and 6 for 12, so most bulbs end up off.",
      "A perfect square has one divisor without a partner (3 * 3 = 9), so it stays on.",
      "Count the perfect squares up to n."
    ],
    "code": "class Solution {\npublic:\n    int bulbSwitch(int n) {\n        int count = 0;\n        while ((long long)(count + 1) * (count + 1) <= n) count++;\n        return count;\n    }\n};",
    "time": "O(sqrt n)",
    "space": "O(1)",
    "mistake": "Do not simulate it. The bulbs left on are 1, 4, 9, 16 and so on."
  },
  "rectangle-area": {
    "problem": "Find the total area covered by two rectangles, counting the shared part once.",
    "input": "A = (0, 0) to (3, 3), B = (2, 1) to (5, 4)",
    "output": "16",
    "idea": "Total = area A + area B - the overlap.",
    "steps": [
      "Calculate both areas.",
      "The overlap starts at the larger left side and ends at the smaller right side; do the same for height.",
      "If the width or height is negative, there is no overlap."
    ],
    "code": "class Solution {\npublic:\n    int computeArea(int ax1, int ay1, int ax2, int ay2, int bx1, int by1, int bx2, int by2) {\n        int areaA = (ax2 - ax1) * (ay2 - ay1);\n        int areaB = (bx2 - bx1) * (by2 - by1);\n        int width = max(0, min(ax2, bx2) - max(ax1, bx1));\n        int height = max(0, min(ay2, by2) - max(ay1, by1));\n        return areaA + areaB - width * height;\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "Use max(0, ...) for the overlap. Two negative values would multiply to a positive area."
  },
  "text-justification": {
    "problem": "Put the words in lines of exactly maxWidth characters. Spread the spaces evenly, with extra ones on the left. The last line is left-aligned.",
    "input": "words = [\"we\", \"can\", \"do\", \"it\"], maxWidth = 7",
    "output": "[\"we  can\", \"do it  \"]",
    "idea": "Handle one line at a time: first choose its words, then work out the spaces.",
    "steps": [
      "Take words while they fit with one space between them.",
      "For a normal line, spaces / gaps goes in every gap, and the first (spaces % gaps) gaps get one more.",
      "For the last line or a single word, use one space and fill the rest on the right."
    ],
    "code": "class Solution {\npublic:\n    vector<string> fullJustify(vector<string>& words, int maxWidth) {\n        vector<string> result;\n        int n = words.size(), i = 0;\n        while (i < n) {\n            // words[i .. j - 1] go on this line\n            int j = i, letters = 0;\n            while (j < n && letters + (int)words[j].size() + (j - i) <= maxWidth) {\n                letters += words[j].size();\n                j++;\n            }\n\n            int gaps = j - i - 1, spaces = maxWidth - letters;\n            string line = words[i];\n            for (int k = i + 1; k < j; k++) {\n                int width = 1;\n                if (j < n) width = spaces / gaps + (k - i <= spaces % gaps ? 1 : 0);\n                line += string(width, ' ') + words[k];\n            }\n            line += string(maxWidth - (int)line.size(), ' ');\n            result.push_back(line);\n            i = j;\n        }\n        return result;\n    }\n};",
    "time": "O(total characters)",
    "space": "O(maxWidth) extra",
    "mistake": "A line with one word has 0 gaps. Treat it like the last line to avoid dividing by zero."
  }
};
