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
  "valid-mountain-array": {
    "problem": "Does the array go strictly up and then strictly down?",
    "input": "arr = [1, 4, 6, 3]",
    "output": "true",
    "idea": "Walk up as far as you can, then walk down. You must finish at the last index.",
    "steps": [
      "Move right while the next number is larger.",
      "The peak cannot be the first or the last index.",
      "Move right while the next number is smaller, and check that you reached the end."
    ],
    "code": "class Solution {\npublic:\n    bool validMountainArray(vector<int>& arr) {\n        int n = arr.size(), i = 0;\n        while (i + 1 < n && arr[i] < arr[i + 1]) i++;\n        if (i == 0 || i == n - 1) return false;\n        while (i + 1 < n && arr[i] > arr[i + 1]) i++;\n        return i == n - 1;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Two equal neighbours make it false. Use < and >, not <= and >=."
  },
  "replace-elements-with-greatest-element-on-right-side": {
    "problem": "Replace every element with the largest element on its right. The last one becomes -1.",
    "input": "arr = [9, 2, 7, 4]",
    "output": "[7, 7, 4, -1]",
    "idea": "Go from right to left and carry the largest value seen so far.",
    "steps": [
      "Start with best = -1.",
      "From the end, remember the current value.",
      "Write best in its place, then update best with the remembered value."
    ],
    "code": "class Solution {\npublic:\n    vector<int> replaceElements(vector<int>& arr) {\n        int best = -1;\n        for (int i = (int)arr.size() - 1; i >= 0; i--) {\n            int value = arr[i];\n            arr[i] = best;\n            best = max(best, value);\n        }\n        return arr;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Save the old value before you overwrite it. You still need it for best."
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
  "pairs-of-songs-with-total-durations-divisible-by-60": {
    "problem": "Count the pairs of songs whose total time is divisible by 60.",
    "input": "time = [30, 20, 150, 100, 40]",
    "output": "3",
    "idea": "Only the remainder by 60 matters. A song with remainder r needs one with 60 - r.",
    "steps": [
      "Keep a count of each remainder seen so far.",
      "For a song, add the count of remainder (60 - r) % 60.",
      "Then count this song's own remainder."
    ],
    "code": "class Solution {\npublic:\n    int numPairsDivisibleBy60(vector<int>& time) {\n        int seen[60] = {0}, pairs = 0;\n        for (int t : time) {\n            int r = t % 60;\n            pairs += seen[(60 - r) % 60];\n            seen[r]++;\n        }\n        return pairs;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Remainder 0 needs another 0, not 60. The extra % 60 handles it."
  },
  "k-diff-pairs-in-an-array": {
    "problem": "Count the different pairs of values whose difference is exactly k.",
    "input": "nums = [3, 1, 4, 1, 5], k = 2",
    "output": "2",
    "idea": "Count each value. Then for each different value, look for value + k.",
    "steps": [
      "Put the counts in a map.",
      "If k is 0, count the values that appear at least twice.",
      "Otherwise count the values where value + k also exists."
    ],
    "code": "class Solution {\npublic:\n    int findPairs(vector<int>& nums, int k) {\n        unordered_map<int, int> count;\n        for (int value : nums) count[value]++;\n        int pairs = 0;\n        for (auto& [value, times] : count) {\n            if (k == 0) pairs += times > 1;\n            else pairs += count.count(value + k);\n        }\n        return pairs;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "k = 0 is a separate case, because every value would find itself."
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
  "shortest-unsorted-continuous-subarray": {
    "problem": "Find the length of the shortest part that you must sort to make the whole array sorted.",
    "input": "nums = [2, 6, 4, 8, 10, 9, 15]",
    "output": "5",
    "idea": "A number is out of place if something larger is before it or something smaller is after it.",
    "steps": [
      "From the left, keep the maximum. The last number below it is the right end.",
      "From the right, keep the minimum. The last number above it is the left end.",
      "Return the length between the two ends."
    ],
    "code": "class Solution {\npublic:\n    int findUnsortedSubarray(vector<int>& nums) {\n        int n = nums.size(), start = 0, end = -1;\n        int largest = nums[0], smallest = nums[n - 1];\n        for (int i = 0; i < n; i++) {\n            if (nums[i] < largest) end = i;\n            else largest = nums[i];\n            int j = n - 1 - i;\n            if (nums[j] > smallest) start = j;\n            else smallest = nums[j];\n        }\n        return end - start + 1;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "If the array is already sorted the answer is 0. Starting with end = -1 and start = 0 gives that."
  },
  "longest-mountain-in-array": {
    "problem": "Find the length of the longest part that goes strictly up and then strictly down.",
    "input": "arr = [2, 1, 4, 7, 3, 2, 5]",
    "output": "5",
    "idea": "Count the steps up and the steps down. A mountain needs at least one of each.",
    "steps": [
      "Reset both counts when numbers are equal, or when you go up after going down.",
      "Add one to up or down for each step.",
      "If both are above 0, the length is up + down + 1."
    ],
    "code": "class Solution {\npublic:\n    int longestMountain(vector<int>& arr) {\n        int best = 0, up = 0, down = 0;\n        for (int i = 1; i < (int)arr.size(); i++) {\n            if (arr[i] == arr[i - 1] || (down > 0 && arr[i] > arr[i - 1])) up = down = 0;\n            if (arr[i] > arr[i - 1]) up++;\n            if (arr[i] < arr[i - 1]) down++;\n            if (up > 0 && down > 0) best = max(best, up + down + 1);\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Going up only, or down only, is not a mountain."
  },
  "car-pooling": {
    "problem": "A car drives one way. Can it carry every trip [passengers, from, to] without passing its capacity?",
    "input": "trips = [[2,1,5],[3,3,7]], capacity = 4",
    "output": "false",
    "idea": "Write only the changes: people get in at from and get out at to. Then add up along the road.",
    "steps": [
      "Make an array of changes for the stops 0 to 1000.",
      "Add passengers at from and subtract them at to.",
      "Walk along the stops and check that the total never passes capacity."
    ],
    "code": "class Solution {\npublic:\n    bool carPooling(vector<vector<int>>& trips, int capacity) {\n        vector<int> change(1001, 0);\n        for (auto& trip : trips) {\n            change[trip[1]] += trip[0];\n            change[trip[2]] -= trip[0];\n        }\n        int inside = 0;\n        for (int c : change) {\n            inside += c;\n            if (inside > capacity) return false;\n        }\n        return true;\n    }\n};",
    "time": "O(n + 1001)",
    "space": "O(1001)",
    "mistake": "Passengers leave at `to`, so the seat is free for someone who gets in there."
  },
  "contiguous-array": {
    "problem": "Find the longest part of a 0/1 array that has as many 0s as 1s.",
    "input": "nums = [0, 1, 1, 0, 1]",
    "output": "4",
    "idea": "Count a 0 as -1 and a 1 as +1. If the same sum comes back, the part between has sum 0.",
    "steps": [
      "Store the first index where each sum appears. Sum 0 appears at index -1.",
      "Update the sum for each number.",
      "If the sum was seen, the length is i minus its first index. Otherwise store i."
    ],
    "code": "class Solution {\npublic:\n    int findMaxLength(vector<int>& nums) {\n        unordered_map<int, int> first;\n        first[0] = -1;\n        int sum = 0, best = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            sum += nums[i] == 1 ? 1 : -1;\n            if (first.count(sum)) best = max(best, i - first[sum]);\n            else first[sum] = i;\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Never overwrite the first index of a sum. The earliest one gives the longest part."
  },
  "maximum-sum-circular-subarray": {
    "problem": "The array is a circle. Find the largest sum of a non-empty part.",
    "input": "nums = [5, -3, 5]",
    "output": "10",
    "idea": "The best part is either a normal one, or everything except the worst middle part.",
    "steps": [
      "Run Kadane for the maximum sum and also for the minimum sum.",
      "Keep the total too.",
      "Return the larger of max and total - min."
    ],
    "code": "class Solution {\npublic:\n    int maxSubarraySumCircular(vector<int>& nums) {\n        int total = 0, high = 0, low = 0;\n        int best = nums[0], worst = nums[0];\n        for (int value : nums) {\n            high = max(high + value, value);\n            low = min(low + value, value);\n            best = max(best, high);\n            worst = min(worst, low);\n            total += value;\n        }\n        return best < 0 ? best : max(best, total - worst);\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "If every number is negative, total - min would be an empty part. Return max in that case."
  },
  "minimum-number-of-arrows-to-burst-balloons": {
    "problem": "Each balloon covers [start, end]. Find the fewest vertical arrows that burst them all.",
    "input": "points = [[10,16],[2,8],[1,6],[7,12]]",
    "output": "2",
    "idea": "Sort by end. Shoot at the first end, because that arrow bursts the most without missing this balloon.",
    "steps": [
      "Sort the balloons by their end.",
      "Shoot at the end of the first one.",
      "When a balloon starts after the last arrow, shoot a new arrow at its end."
    ],
    "code": "class Solution {\npublic:\n    int findMinArrowShots(vector<vector<int>>& points) {\n        sort(points.begin(), points.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] < b[1];\n        });\n        int arrows = 1, arrow = points[0][1];\n        for (auto& p : points) {\n            if (p[0] > arrow) {\n                arrows++;\n                arrow = p[1];\n            }\n        }\n        return arrows;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(log n)",
    "mistake": "Touching balloons share an arrow, so start a new one only when start > arrow, not >=."
  },
  "put-marbles-in-bags": {
    "problem": "Split the marbles in order into k bags. A bag costs its first plus its last weight. Return the largest total minus the smallest total.",
    "input": "weights = [1, 3, 5, 1], k = 2",
    "output": "4",
    "idea": "Each cut adds the two neighbours at that place. The first and last marble always count, so they cancel.",
    "steps": [
      "Make a list of the sums of every two neighbours.",
      "Sort it.",
      "Add the k - 1 largest and subtract the k - 1 smallest."
    ],
    "code": "class Solution {\npublic:\n    long long putMarbles(vector<int>& weights, int k) {\n        vector<int> cuts;\n        for (int i = 1; i < (int)weights.size(); i++) cuts.push_back(weights[i - 1] + weights[i]);\n        sort(cuts.begin(), cuts.end());\n        long long difference = 0;\n        for (int i = 0; i < k - 1; i++) {\n            difference += cuts[cuts.size() - 1 - i] - cuts[i];\n        }\n        return difference;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(n)",
    "mistake": "k bags need k - 1 cuts, not k. The answer can pass int, so use long long."
  },
  "minimum-number-of-increments-on-subarrays-to-form-a-target-array": {
    "problem": "Start with all zeros. One step adds 1 to every element of any subarray. Find the fewest steps to reach target.",
    "input": "target = [3, 1, 2]",
    "output": "4",
    "idea": "Going up from the left neighbour needs new steps. Going down needs none.",
    "steps": [
      "The first element needs target[0] steps.",
      "For each next element, add the increase from the one before it.",
      "If it does not increase, add nothing."
    ],
    "code": "class Solution {\npublic:\n    int minNumberOperations(vector<int>& target) {\n        int steps = target[0];\n        for (int i = 1; i < (int)target.size(); i++) {\n            steps += max(0, target[i] - target[i - 1]);\n        }\n        return steps;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "You do not need to simulate anything. Only the increases count."
  },
  "count-subarrays-with-fixed-bounds": {
    "problem": "Count the subarrays whose minimum is minK and whose maximum is maxK.",
    "input": "nums = [1, 3, 5, 2, 7, 5], minK = 1, maxK = 5",
    "output": "2",
    "idea": "For each right end, only three positions matter: the last minK, the last maxK, and the last bad number.",
    "steps": [
      "Update the last position of minK, of maxK, and of any number outside the range.",
      "A valid start is after the bad number and not after the earlier of the other two.",
      "Add that many starts, if it is above 0."
    ],
    "code": "class Solution {\npublic:\n    long long countSubarrays(vector<int>& nums, int minK, int maxK) {\n        long long total = 0;\n        int lastMin = -1, lastMax = -1, lastBad = -1;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (nums[i] < minK || nums[i] > maxK) lastBad = i;\n            if (nums[i] == minK) lastMin = i;\n            if (nums[i] == maxK) lastMax = i;\n            total += max(0, min(lastMin, lastMax) - lastBad);\n        }\n        return total;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "minK and maxK can be the same number, so use two separate ifs and not else."
  },
  "minimum-number-of-taps-to-open-to-water-a-garden": {
    "problem": "The garden is from 0 to n. Tap i waters i - ranges[i] to i + ranges[i]. Find the fewest taps, or -1.",
    "input": "n = 5, ranges = [3, 4, 1, 1, 0, 0]",
    "output": "1",
    "idea": "It is Jump Game II. For each start point, keep how far right one tap can water.",
    "steps": [
      "For each tap, store its right end at its left start.",
      "Walk from 0 and keep the farthest reach.",
      "When you pass the end of the current tap, open one more and move the end to the farthest reach."
    ],
    "code": "class Solution {\npublic:\n    int minTaps(int n, vector<int>& ranges) {\n        vector<int> reach(n + 1, 0);\n        for (int i = 0; i <= n; i++) {\n            int left = max(0, i - ranges[i]);\n            reach[left] = max(reach[left], min(n, i + ranges[i]));\n        }\n        int taps = 0, end = 0, farthest = 0;\n        for (int i = 0; i < n; i++) {\n            farthest = max(farthest, reach[i]);\n            if (i == end) {\n                if (farthest <= i) return -1;\n                taps++;\n                end = farthest;\n            }\n        }\n        return taps;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "If the farthest reach is still the current place, there is a dry gap. Return -1."
  },
  "minimum-cost-to-make-array-equal": {
    "problem": "Changing nums[i] by 1 costs cost[i]. Find the smallest cost to make all numbers equal.",
    "input": "nums = [1, 3, 5, 2], cost = [2, 3, 1, 14]",
    "output": "8",
    "idea": "The best target is the weighted median: the value where half of the total cost is reached.",
    "steps": [
      "Pair each number with its cost and sort.",
      "Add up the costs until you reach half of the total. That number is the target.",
      "Add the cost of moving every number to the target."
    ],
    "code": "class Solution {\npublic:\n    long long minCost(vector<int>& nums, vector<int>& cost) {\n        vector<pair<int, int>> items;\n        long long total = 0, sum = 0, answer = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            items.push_back({nums[i], cost[i]});\n            total += cost[i];\n        }\n        sort(items.begin(), items.end());\n        int target = 0;\n        for (auto& [value, c] : items) {\n            sum += c;\n            target = value;\n            if (sum * 2 >= total) break;\n        }\n        for (auto& [value, c] : items) answer += 1LL * abs(value - target) * c;\n        return answer;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(n)",
    "mistake": "It is the median by cost, not the normal median or the average."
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
  "split-a-string-in-balanced-strings": {
    "problem": "Split the string into the most parts that each have as many L as R.",
    "input": "s = \"RLRRLLRL\"",
    "output": "3",
    "idea": "Cut as soon as the counts are equal. Waiting never gives more parts.",
    "steps": [
      "Add 1 for L and subtract 1 for R.",
      "Each time the balance is 0, count one part."
    ],
    "code": "class Solution {\npublic:\n    int balancedStringSplit(string s) {\n        int balance = 0, parts = 0;\n        for (char c : s) {\n            balance += c == 'L' ? 1 : -1;\n            if (balance == 0) parts++;\n        }\n        return parts;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "You do not need to build the parts. Counting the zeros is enough."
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
  "remove-all-adjacent-duplicates-in-string": {
    "problem": "Keep removing two equal letters that are next to each other. Return what is left.",
    "input": "s = \"abccbx\"",
    "output": "\"ax\"",
    "idea": "Build the answer like a stack: a letter equal to the last one removes it.",
    "steps": [
      "Start with an empty answer.",
      "If the letter equals the last letter of the answer, remove that one.",
      "Otherwise add the letter."
    ],
    "code": "class Solution {\npublic:\n    string removeDuplicates(string s) {\n        string kept;\n        for (char c : s) {\n            if (!kept.empty() && kept.back() == c) kept.pop_back();\n            else kept.push_back(c);\n        }\n        return kept;\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "Check that the answer is not empty before you read its last letter."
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
  "minimum-time-difference": {
    "problem": "Given times as \"HH:MM\", find the smallest difference in minutes between any two.",
    "input": "timePoints = [\"23:50\", \"00:10\", \"12:00\"]",
    "output": "20",
    "idea": "Turn the times into minutes and sort. Only neighbours matter, plus the last with the first.",
    "steps": [
      "Change each time to minutes after midnight.",
      "Sort them and check each pair of neighbours.",
      "Also check from the last time, past midnight, to the first."
    ],
    "code": "class Solution {\npublic:\n    int findMinDifference(vector<string>& timePoints) {\n        vector<int> minutes;\n        for (string& t : timePoints) {\n            minutes.push_back(stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3)));\n        }\n        sort(minutes.begin(), minutes.end());\n        int best = minutes[0] + 1440 - minutes.back();\n        for (int i = 1; i < (int)minutes.size(); i++) {\n            best = min(best, minutes[i] - minutes[i - 1]);\n        }\n        return best;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(n)",
    "mistake": "Do not forget midnight. 23:50 and 00:10 are 20 minutes apart."
  },
  "optimal-partition-of-string": {
    "problem": "Split the string into the fewest parts so that no letter repeats inside a part.",
    "input": "s = \"abacaba\"",
    "output": "4",
    "idea": "Make each part as long as you can. Start a new one only when a letter repeats.",
    "steps": [
      "Keep the letters of the current part.",
      "If the letter is already there, start a new part and clear them.",
      "Add the letter to the current part."
    ],
    "code": "class Solution {\npublic:\n    int partitionString(string s) {\n        int parts = 1;\n        vector<bool> used(26, false);\n        for (char c : s) {\n            if (used[c - 'a']) {\n                parts++;\n                fill(used.begin(), used.end(), false);\n            }\n            used[c - 'a'] = true;\n        }\n        return parts;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Start the count at 1. The last part has no repeat after it to count it."
  },
  "partition-labels": {
    "problem": "Split the string into the most parts so that each letter appears in only one part. Return their lengths.",
    "input": "s = \"abacdc\"",
    "output": "[3, 3]",
    "idea": "A part must reach the last position of every letter inside it.",
    "steps": [
      "Store the last position of each letter.",
      "Walk through and keep the farthest last position.",
      "When you reach it, close the part."
    ],
    "code": "class Solution {\npublic:\n    vector<int> partitionLabels(string s) {\n        int last[26] = {0};\n        for (int i = 0; i < (int)s.size(); i++) last[s[i] - 'a'] = i;\n        vector<int> sizes;\n        int start = 0, end = 0;\n        for (int i = 0; i < (int)s.size(); i++) {\n            end = max(end, last[s[i] - 'a']);\n            if (i == end) {\n                sizes.push_back(end - start + 1);\n                start = i + 1;\n            }\n        }\n        return sizes;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Update the end before you compare it with i."
  },
  "remove-all-occurrences-of-a-substring": {
    "problem": "Keep removing the leftmost copy of part from s until none is left.",
    "input": "s = \"daabcbaabcbc\", part = \"abc\"",
    "output": "\"dab\"",
    "idea": "Build the answer letter by letter. Check only whether it now ends with part.",
    "steps": [
      "Add the next letter to the answer.",
      "If the last letters equal part, remove them.",
      "Go on to the end."
    ],
    "code": "class Solution {\npublic:\n    string removeOccurrences(string s, string part) {\n        string kept;\n        int m = part.size();\n        for (char c : s) {\n            kept.push_back(c);\n            int start = (int)kept.size() - m;\n            if (start >= 0 && kept.compare(start, m, part) == 0) kept.resize(start);\n        }\n        return kept;\n    }\n};",
    "time": "O(n * m)",
    "space": "O(n)",
    "mistake": "Removing a copy can join the two sides into a new copy. The build-up catches that."
  },
  "validate-ip-address": {
    "problem": "Return \"IPv4\", \"IPv6\" or \"Neither\" for the text.",
    "input": "queryIP = \"192.0.2.10\"",
    "output": "\"IPv4\"",
    "idea": "Split it into pieces, then check each piece with the rules of its type.",
    "steps": [
      "If there is a dot, split by dots: exactly 4 numbers from 0 to 255 with no leading zero.",
      "If there is a colon, split by colons: exactly 8 pieces of 1 to 4 hex digits.",
      "Otherwise return \"Neither\"."
    ],
    "code": "class Solution {\npublic:\n    vector<string> split(const string& text, char mark) {\n        vector<string> pieces(1);\n        for (char c : text) {\n            if (c == mark) pieces.push_back(\"\");\n            else pieces.back() += c;\n        }\n        return pieces;\n    }\n    bool isV4(const string& p) {\n        if (p.empty() || p.size() > 3 || (p.size() > 1 && p[0] == '0')) return false;\n        for (char c : p) if (!isdigit(c)) return false;\n        return stoi(p) <= 255;\n    }\n    bool isV6(const string& p) {\n        if (p.empty() || p.size() > 4) return false;\n        for (char c : p) if (!isxdigit(c)) return false;\n        return true;\n    }\n    string validIPAddress(string queryIP) {\n        bool v4 = queryIP.find('.') != string::npos;\n        vector<string> pieces = split(queryIP, v4 ? '.' : ':');\n        if (pieces.size() != (v4 ? 4u : 8u)) return \"Neither\";\n        for (string& p : pieces) {\n            if (v4 ? !isV4(p) : !isV6(p)) return \"Neither\";\n        }\n        return v4 ? \"IPv4\" : \"IPv6\";\n    }\n};",
    "time": "O(n)",
    "space": "O(n)",
    "mistake": "A dot or colon at the end makes an empty last piece. It must be found as wrong."
  },
  "minimum-deletions-to-make-character-frequencies-unique": {
    "problem": "Delete the fewest letters so that no two letters appear the same number of times.",
    "input": "s = \"aaabbbcc\"",
    "output": "2",
    "idea": "Take the counts from largest to smallest. Each must be smaller than the one before it.",
    "steps": [
      "Count the letters and sort the counts from large to small.",
      "Keep the largest count still allowed.",
      "If a count is larger, delete down to the limit. The next limit is one less."
    ],
    "code": "class Solution {\npublic:\n    int minDeletions(string s) {\n        vector<int> count(26, 0);\n        for (char c : s) count[c - 'a']++;\n        sort(count.rbegin(), count.rend());\n        int deleted = 0, limit = s.size();\n        for (int c : count) {\n            int keep = min(c, limit);\n            deleted += c - keep;\n            limit = max(0, keep - 1);\n        }\n        return deleted;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "A count can go down to 0 but not below it. Many letters may have count 0."
  },
  "reverse-substrings-between-each-pair-of-parentheses": {
    "problem": "Reverse the text inside each pair of brackets, starting from the innermost. Return it without brackets.",
    "input": "s = \"(u(love)i)\"",
    "output": "\"iloveu\"",
    "idea": "When you open a bracket, remember where it started. When you close it, reverse from there.",
    "steps": [
      "Add normal letters to the answer.",
      "At ( push the answer's current length.",
      "At ) pop that length and reverse the answer from there to the end."
    ],
    "code": "class Solution {\npublic:\n    string reverseParentheses(string s) {\n        string result;\n        stack<int> starts;\n        for (char c : s) {\n            if (c == '(') {\n                starts.push(result.size());\n            } else if (c == ')') {\n                reverse(result.begin() + starts.top(), result.end());\n                starts.pop();\n            } else {\n                result += c;\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(n^2)",
    "space": "O(n)",
    "mistake": "Reverse only from the matching ( and not the whole answer."
  },
  "largest-number": {
    "problem": "Join the numbers in the order that makes the largest number. Return it as a string.",
    "input": "nums = [3, 30, 34, 5, 9]",
    "output": "\"9534330\"",
    "idea": "To order two numbers, compare a + b with b + a as text.",
    "steps": [
      "Change the numbers to strings.",
      "Sort so that a comes first when a + b is larger than b + a.",
      "Join them."
    ],
    "code": "class Solution {\npublic:\n    string largestNumber(vector<int>& nums) {\n        vector<string> words;\n        for (int value : nums) words.push_back(to_string(value));\n        sort(words.begin(), words.end(), [](const string& a, const string& b) {\n            return a + b > b + a;\n        });\n        if (words[0] == \"0\") return \"0\";\n        string result;\n        for (string& w : words) result += w;\n        return result;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(n)",
    "mistake": "If the largest is \"0\", every number is 0. Return \"0\" and not \"000\"."
  },
  "valid-number": {
    "problem": "Is the text a valid number, such as \"2\", \"-0.1\" or \"53.5e93\"?",
    "input": "s = \"53.5e93\"",
    "output": "true",
    "idea": "Read it once and remember three things: a digit, a dot, and an e.",
    "steps": [
      "A sign is allowed only at the start or right after e.",
      "A dot is allowed once and not after e.",
      "e is allowed once and only after a digit. Digits must follow it, so reset the digit flag."
    ],
    "code": "class Solution {\npublic:\n    bool isNumber(string s) {\n        bool digit = false, dot = false, exponent = false;\n        for (int i = 0; i < (int)s.size(); i++) {\n            char c = s[i];\n            if (isdigit(c)) {\n                digit = true;\n            } else if (c == '+' || c == '-') {\n                if (i > 0 && s[i - 1] != 'e' && s[i - 1] != 'E') return false;\n            } else if (c == '.') {\n                if (dot || exponent) return false;\n                dot = true;\n            } else if (c == 'e' || c == 'E') {\n                if (exponent || !digit) return false;\n                exponent = true;\n                digit = false;\n            } else {\n                return false;\n            }\n        }\n        return digit;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "\"4.\" and \".5\" are valid, but \".\" and \"4e\" are not. The digit flag at the end decides."
  },
  "last-substring-in-lexicographical-order": {
    "problem": "Find the substring that would come last in dictionary order.",
    "input": "s = \"abab\"",
    "output": "\"bab\"",
    "idea": "The answer always runs to the end of s. So compare two start positions and drop the worse one.",
    "steps": [
      "Keep the best start i, a rival start j, and the matched length k.",
      "While letters match, increase k.",
      "If the rival is better, move i past the matched part. Otherwise move j past it."
    ],
    "code": "class Solution {\npublic:\n    string lastSubstring(string s) {\n        int n = s.size(), i = 0, j = 1, k = 0;\n        while (j + k < n) {\n            if (s[i + k] == s[j + k]) {\n                k++;\n            } else if (s[i + k] < s[j + k]) {\n                i = max(i + k + 1, j);\n                j = i + 1;\n                k = 0;\n            } else {\n                j += k + 1;\n                k = 0;\n            }\n        }\n        return s.substr(i);\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "After i moves, j must still be ahead of it. Use max(i + k + 1, j)."
  },
  "minimum-number-of-moves-to-make-palindrome": {
    "problem": "One move swaps two neighbouring letters. Find the fewest moves to make a palindrome.",
    "input": "s = \"letelt\"",
    "output": "2",
    "idea": "Fix the outer letters first. Bring the partner of the left letter to the right end.",
    "steps": [
      "Look from the right for a letter equal to the left one.",
      "Move it to the right end by swaps and count them. Then go inside.",
      "If there is no partner, it is the middle letter. Swap it one step right and try again."
    ],
    "code": "class Solution {\npublic:\n    int minMovesToMakePalindrome(string s) {\n        int left = 0, right = (int)s.size() - 1, moves = 0;\n        while (left < right) {\n            int k = right;\n            while (s[k] != s[left]) k--;\n            if (k == left) {\n                swap(s[left], s[left + 1]);\n                moves++;\n                continue;\n            }\n            while (k < right) {\n                swap(s[k], s[k + 1]);\n                k++;\n                moves++;\n            }\n            left++;\n            right--;\n        }\n        return moves;\n    }\n};",
    "time": "O(n^2)",
    "space": "O(1)",
    "mistake": "The letter without a partner is not an error. The length is odd and it belongs in the middle."
  },
  "number-of-atoms": {
    "problem": "Count each atom in a chemical formula. Return the names in sorted order with their counts.",
    "input": "formula = \"K4(ON(SO3)2)2\"",
    "output": "\"K4N2O14S4\"",
    "idea": "Read it from right to left. You then see each multiplier before the atoms it belongs to.",
    "steps": [
      "Collect the digits into a number (no number means 1).",
      "At ) push the multiplier, and at ( pop it.",
      "Build the name from its small letters up to the capital one, and add number times multiplier."
    ],
    "code": "class Solution {\npublic:\n    string countOfAtoms(string formula) {\n        map<string, int> count;\n        stack<int> multiplier;\n        multiplier.push(1);\n        string name, digits;\n        for (int i = (int)formula.size() - 1; i >= 0; i--) {\n            char c = formula[i];\n            if (isdigit(c)) {\n                digits = c + digits;\n            } else if (c == ')') {\n                multiplier.push(multiplier.top() * (digits.empty() ? 1 : stoi(digits)));\n                digits = \"\";\n            } else if (c == '(') {\n                multiplier.pop();\n            } else {\n                name = c + name;\n                if (isupper(c)) {\n                    count[name] += multiplier.top() * (digits.empty() ? 1 : stoi(digits));\n                    name = digits = \"\";\n                }\n            }\n        }\n        string result;\n        for (auto& [atom, times] : count) {\n            result += atom;\n            if (times > 1) result += to_string(times);\n        }\n        return result;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(n)",
    "mistake": "Do not print a count of 1. \"H2O\" is right and \"H2O1\" is wrong."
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
  },
  "number-of-changing-keys": {
    "problem": "Count how many times the typist changed to a different key. Small and capital letters are the same key.",
    "input": "s = \"aAbBcC\"",
    "output": "2",
    "idea": "Compare each letter with the one before it, both in lower case.",
    "steps": [
      "Start from the second letter.",
      "Change both to lower case.",
      "If they differ, count one change."
    ],
    "code": "class Solution {\npublic:\n    int countKeyChanges(string s) {\n        int changes = 0;\n        for (int i = 1; i < (int)s.size(); i++) {\n            if (tolower(s[i]) != tolower(s[i - 1])) changes++;\n        }\n        return changes;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Shift is not a change of key, so 'a' to 'A' counts as 0."
  },
  "minimum-cost-to-move-chips-to-the-same-position": {
    "problem": "Moving a chip by 2 is free and by 1 costs 1. Find the smallest cost to bring all chips together.",
    "input": "position = [2, 2, 2, 3, 3]",
    "output": "2",
    "idea": "Free moves keep a chip on odd or even places. So only odd and even matter.",
    "steps": [
      "Count the chips on odd places and on even places.",
      "Move the smaller group. Each chip costs 1."
    ],
    "code": "class Solution {\npublic:\n    int minCostToMoveChips(vector<int>& position) {\n        int odd = 0;\n        for (int p : position) odd += p % 2;\n        return min(odd, (int)position.size() - odd);\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "The actual positions do not matter, even if they are very large."
  },
  "two-furthest-houses-with-different-colors": {
    "problem": "Find the largest distance between two houses of different colours.",
    "input": "colors = [1, 1, 1, 6, 1, 1, 1]",
    "output": "3",
    "idea": "One of the two houses is always the first or the last one.",
    "steps": [
      "Check every house against the first one.",
      "Check every house against the last one.",
      "Keep the largest distance where the colours differ."
    ],
    "code": "class Solution {\npublic:\n    int maxDistance(vector<int>& colors) {\n        int n = colors.size(), best = 0;\n        for (int i = 0; i < n; i++) {\n            if (colors[i] != colors[0]) best = max(best, i);\n            if (colors[i] != colors[n - 1]) best = max(best, n - 1 - i);\n        }\n        return best;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Checking only against the first house is not enough."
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
  "sequential-digits": {
    "problem": "List the numbers from low to high whose digits each go up by 1, such as 234.",
    "input": "low = 100, high = 300",
    "output": "[123, 234]",
    "idea": "Every such number is a slice of \"123456789\", so there are only a few.",
    "steps": [
      "Try each length from 2 to 9.",
      "Slide a window of that length over \"123456789\".",
      "Keep the numbers inside the range."
    ],
    "code": "class Solution {\npublic:\n    vector<int> sequentialDigits(int low, int high) {\n        string digits = \"123456789\";\n        vector<int> result;\n        for (int length = 2; length <= 9; length++) {\n            for (int start = 0; start + length <= 9; start++) {\n                int value = stoi(digits.substr(start, length));\n                if (value >= low && value <= high) result.push_back(value);\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(1)",
    "space": "O(1)",
    "mistake": "Go by length first. The answers then come out sorted."
  },
  "partitioning-into-minimum-number-of-deci-binary-numbers": {
    "problem": "Use the fewest numbers made only of 0s and 1s that add up to n.",
    "input": "n = \"32\"",
    "output": "3",
    "idea": "Each number adds at most 1 to a digit. So the largest digit is the answer.",
    "steps": [
      "Go through the digits.",
      "Return the largest one."
    ],
    "code": "class Solution {\npublic:\n    int minPartitions(string n) {\n        return *max_element(n.begin(), n.end()) - '0';\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "n can have 100000 digits, so read it as text and never change it to an int."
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
  "rotating-the-box": {
    "problem": "Turn the box 90 degrees to the right. Stones (#) fall down until they hit a wall (*), a stone or the floor.",
    "input": "box = [[\"#\", \".\", \"#\"]]",
    "output": "[[\".\"], [\"#\"], [\"#\"]]",
    "idea": "Down after the turn is right before it. So let the stones slide right first, then turn the box.",
    "steps": [
      "In each row go from right to left and keep the free place.",
      "A wall sets the free place just before it. A stone moves there.",
      "Copy cell (r, c) to (c, rows - 1 - r)."
    ],
    "code": "class Solution {\npublic:\n    vector<vector<char>> rotateTheBox(vector<vector<char>>& box) {\n        int rows = box.size(), cols = box[0].size();\n        vector<vector<char>> result(cols, vector<char>(rows, '.'));\n        for (int r = 0; r < rows; r++) {\n            int freeCell = cols - 1;\n            for (int c = cols - 1; c >= 0; c--) {\n                if (box[r][c] == '*') {\n                    result[c][rows - 1 - r] = '*';\n                    freeCell = c - 1;\n                } else if (box[r][c] == '#') {\n                    result[freeCell][rows - 1 - r] = '#';\n                    freeCell--;\n                }\n            }\n        }\n        return result;\n    }\n};",
    "time": "O(rows * columns)",
    "space": "O(rows * columns)",
    "mistake": "Move the stones before turning. Doing it after also works but needs harder indexes."
  },
  "reach-a-number": {
    "problem": "Start at 0. Move i goes i steps left or right. Find the fewest moves to reach target.",
    "input": "target = 2",
    "output": "3",
    "idea": "Go right until you reach or pass the target. An even extra can be fixed by turning one move around.",
    "steps": [
      "Use the positive value of target.",
      "Add 1, 2, 3, ... until the sum is at least target.",
      "Go on while sum - target is odd."
    ],
    "code": "class Solution {\npublic:\n    int reachNumber(int target) {\n        target = abs(target);\n        int sum = 0, moves = 0;\n        while (sum < target || (sum - target) % 2 != 0) {\n            moves++;\n            sum += moves;\n        }\n        return moves;\n    }\n};",
    "time": "O(sqrt(target))",
    "space": "O(1)",
    "mistake": "Turning a move around changes the sum by an even number. That is why an odd extra needs more moves."
  },
  "minimum-initial-energy-to-finish-tasks": {
    "problem": "Task [actual, minimum] needs `minimum` energy to start and uses `actual`. Find the smallest energy to start with.",
    "input": "tasks = [[1,2],[2,4],[4,8]]",
    "output": "8",
    "idea": "Do first the task that gives back the most: the one with the largest minimum - actual.",
    "steps": [
      "Sort by minimum - actual, largest first.",
      "Keep the energy used so far.",
      "Before each task you need used + minimum. The answer is the largest of these."
    ],
    "code": "class Solution {\npublic:\n    int minimumEffort(vector<vector<int>>& tasks) {\n        sort(tasks.begin(), tasks.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] - a[0] > b[1] - b[0];\n        });\n        int used = 0, need = 0;\n        for (auto& task : tasks) {\n            need = max(need, used + task[1]);\n            used += task[0];\n        }\n        return need;\n    }\n};",
    "time": "O(n log n)",
    "space": "O(log n)",
    "mistake": "Do not sort by minimum alone. The energy left after the task is what helps the next one."
  },
  "super-washing-machines": {
    "problem": "In one move, any machines can each pass one dress to a neighbour. Find the fewest moves to make all equal, or -1.",
    "input": "machines = [1, 0, 5]",
    "output": "3",
    "idea": "Look at each machine. Either many dresses must pass by it, or it must give away many itself.",
    "steps": [
      "If the total does not divide evenly, return -1.",
      "Keep a running balance of the extra dresses from the left.",
      "The answer is the largest of the balance (without its sign) and of one machine's own extra."
    ],
    "code": "class Solution {\npublic:\n    int findMinMoves(vector<int>& machines) {\n        int total = accumulate(machines.begin(), machines.end(), 0);\n        int n = machines.size();\n        if (total % n != 0) return -1;\n        int balance = 0, moves = 0;\n        for (int dresses : machines) {\n            int extra = dresses - total / n;\n            balance += extra;\n            moves = max({moves, abs(balance), extra});\n        }\n        return moves;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "A machine can receive from both sides at once but gives only one at a time. So only a positive extra counts."
  },
  "orderly-queue": {
    "problem": "You may move any one of the first k letters to the end, as often as you like. Find the smallest string.",
    "input": "s = \"baaca\", k = 3",
    "output": "\"aaabc\"",
    "idea": "With k of 2 or more you can swap neighbours, so any order is possible. With k = 1 you can only rotate.",
    "steps": [
      "If k > 1, return the sorted letters.",
      "If k = 1, try every rotation and return the smallest."
    ],
    "code": "class Solution {\npublic:\n    string orderlyQueue(string s, int k) {\n        if (k > 1) {\n            sort(s.begin(), s.end());\n            return s;\n        }\n        string best = s;\n        for (int i = 1; i < (int)s.size(); i++) {\n            best = min(best, s.substr(i) + s.substr(0, i));\n        }\n        return best;\n    }\n};",
    "time": "O(n^2)",
    "space": "O(n)",
    "mistake": "Do not simulate the moves. Ask what orders are possible."
  },
  "number-of-ways-to-divide-a-long-corridor": {
    "problem": "S is a seat and P is a plant. Count the ways to divide the corridor so that each part has exactly two seats.",
    "input": "corridor = \"SSPPSPS\"",
    "output": "3",
    "idea": "Seats must pair up in order. Between two pairs, the wall can go before or after each plant.",
    "steps": [
      "Note the position of every seat.",
      "If the count is 0 or odd, there is no way.",
      "Multiply the gaps between the end of one pair and the start of the next."
    ],
    "code": "class Solution {\npublic:\n    int numberOfWays(string corridor) {\n        long long ways = 1;\n        int seats = 0, last = 0;\n        for (int i = 0; i < (int)corridor.size(); i++) {\n            if (corridor[i] != 'S') continue;\n            seats++;\n            if (seats > 2 && seats % 2 == 1) ways = ways * (i - last) % 1000000007;\n            last = i;\n        }\n        return seats > 0 && seats % 2 == 0 ? (int)ways : 0;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Take the remainder by 1000000007 after every multiplication, and use long long."
  },
  "count-all-valid-pickup-and-delivery-options": {
    "problem": "There are n orders, each with a pickup and a delivery. Count the orders of events where each pickup comes before its delivery.",
    "input": "n = 2",
    "output": "6",
    "idea": "Add the orders one at a time and count the places where the new pair can go.",
    "steps": [
      "Order i is added to a row of 2(i - 1) events.",
      "Its pair has i * (2i - 1) possible places.",
      "Multiply these for every i."
    ],
    "code": "class Solution {\npublic:\n    int countOrders(int n) {\n        long long ways = 1;\n        for (long long i = 1; i <= n; i++) {\n            ways = ways * i % 1000000007 * (2 * i - 1) % 1000000007;\n        }\n        return ways;\n    }\n};",
    "time": "O(n)",
    "space": "O(1)",
    "mistake": "Take the remainder by 1000000007 at each step, and use long long."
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
  }
};
