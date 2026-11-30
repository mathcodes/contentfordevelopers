export interface LeetCodeProblem {
  id: number;
  title: string;
  link: string;
  difficulty: string;
  solved: boolean;
  tags: string[];
}

const rawLeetCodeData: LeetCodeProblem[] = [
  {
    'id': 1,
    'title': '1. Two Sum',
    'link': 'https://leetcode.com/problems/two-sum/',
    'difficulty': 'Easy',
    'solved': true,
    'tags': ['Array', 'Hash_Table']
  },
  {
    'id': 2,
    'title': '2. Add Two Numbers',
    'link': 'https://leetcode.com/problems/add-two-numbers/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['Linked_List', 'Math']
  },
  {
    'id': 3,
    'title': '3. Longest Substring Without Repeating Characters',
    'link': 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['Hash_Table', 'Two_Pointers', 'String', 'Sliding_Window']
  },
  {
    'id': 4,
    'title': '4. Median of Two Sorted Arrays',
    'link': 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
    'difficulty': 'Hard',
    'solved': true,
    'tags': ['Array', 'Binary_Search', 'Divide and Conquer']
  },
  {
    'id': 5,
    'title': '5. Longest Palindromic Substring',
    'link': 'https://leetcode.com/problems/longest-palindromic-substring/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['String', 'Dynamic_Programming']
  },
  {
    'id': 6,
    'title': '6. ZigZag Conversion',
    'link': 'https://leetcode.com/problems/zigzag-conversion/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['String']
  },
  {
    'id': 7,
    'title': '7. Reverse Integer',
    'link': 'https://leetcode.com/problems/reverse-integer/',
    'difficulty': 'Easy',
    'solved': true,
    'tags': ['Math']
  },
  {
    'id': 8,
    'title': '8. String to Integer (atoi)',
    'link': 'https://leetcode.com/problems/string-to-integer-atoi/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['Math', 'String']
  },
  {
    'id': 9,
    'title': '9. Palindrome Number',
    'link': 'https://leetcode.com/problems/palindrome-number/',
    'difficulty': 'Easy',
    'solved': true,
    'tags': ['Math']
  },
  {
    'id': 10,
    'title': '1. Regular Expression Matching',
    'link': 'https://leetcode.com/problems/regular-expression-matching/',
    'difficulty': 'Hard',
    'solved': true,
    'tags': ['String', 'Dynamic_Programming', 'Backtracking']
  },
  {
    'id': 11,
    'title': '11. Container With Most Water',
    'link': 'https://leetcode.com/problems/container-with-most-water/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['Array', 'Two_Pointers']
  },
  {
    'id': 12,
    'title': '12. Integer to Roman',
    'link': 'https://leetcode.com/problems/integer-to-roman/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['Math', 'String']
  },
  {
    'id': 13,
    'title': '13. Roman to Integer',
    'link': 'https://leetcode.com/problems/roman-to-integer/',
    'difficulty': 'Easy',
    'solved': true,
    'tags': ['Math', 'String']
  },
  {
    'id': 14,
    'title': '14. Longest Common Prefix',
    'link': 'https://leetcode.com/problems/longest-common-prefix/',
    'difficulty': 'Easy',
    'solved': true,
    'tags': ['String']
  },
  {
    'id': 15,
    'title': '15. 3Sum',
    'link': 'https://leetcode.com/problems/3sum/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['Array', 'Two_Pointers']
  },
  {
    'id': 16,
    'title': '16. 3Sum Closest',
    'link': 'https://leetcode.com/problems/3sum-closest/',
    'difficulty': 'Medium',
    'solved': true,
    'tags': ['Array', 'Two_Pointers']
  },
  {
    'id': 17,
    'title': '17. Letter Combinations of a Phone Number',
    'link': 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String', 'Backtracking']
  },
  {
    'id': 18,
    'title': '18. 4Sum',
    'link': 'https://leetcode.com/problems/4sum/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Hash_Table', 'Two_Pointers']
  },
  {
    'id': 19,
    'title': '19. Remove Nth Node From End of List',
    'link': 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List', 'Two_Pointers']
  },
  {
    'id': 20,
    'title': '20. Valid Parentheses',
    'link': 'https://leetcode.com/problems/valid-parentheses/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['String', 'Stack']
  },
  {
    'id': 21,
    'title': '21. Merge Two Sorted Lists',
    'link': 'https://leetcode.com/problems/merge-two-sorted-lists/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 22,
    'title': '22. Generate Parentheses',
    'link': 'https://leetcode.com/problems/generate-parentheses/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String', 'Backtracking']
  },
  {
    'id': 23,
    'title': '23. Merge k Sorted Lists',
    'link': 'https://leetcode.com/problems/merge-k-sorted-lists/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Linked_List', 'Divide and Conquer', 'Heap']
  },
  {
    'id': 24,
    'title': '24. Swap Nodes in Pairs',
    'link': 'https://leetcode.com/problems/swap-nodes-in-pairs/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 25,
    'title': '25. Reverse Nodes in k-Group',
    'link': 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 26,
    'title': '26. Remove Duplicates from Sorted Array',
    'link': 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Two_Pointers']
  },
  {
    'id': 27,
    'title': '27. Remove Element',
    'link': 'https://leetcode.com/problems/remove-element/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Two_Pointers']
  },
  {
    'id': 28,
    'title': '28. Implement strStr()',
    'link': 'https://leetcode.com/problems/implement-strstr/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Two_Pointers', 'String']
  },
  {
    'id': 29,
    'title': '29. Divide Two Integers',
    'link': 'https://leetcode.com/problems/divide-two-integers/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Math', 'Binary_Search']
  },
  {
    'id': 30,
    'title': '30. Substring with Concatenation of All Words',
    'link': 'https://leetcode.com/problems/substring-with-concatenation-of-all-words/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Hash_Table', 'Two_Pointers', 'String']
  },
  {
    'id': 31,
    'title': '31. Next Permutation',
    'link': 'https://leetcode.com/problems/next-permutation/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 32,
    'title': '32. Longest Valid Parentheses',
    'link': 'https://leetcode.com/problems/longest-valid-parentheses/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming']
  },
  {
    'id': 33,
    'title': '33. Search in Rotated Sorted Array',
    'link': 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 34,
    'title': '34. Find First and Last Position of Element in Sorted Array',
    'link': 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 35,
    'title': '35. Search Insert Position',
    'link': 'https://leetcode.com/problems/search-insert-position/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 36,
    'title': '36. Valid Sudoku',
    'link': 'https://leetcode.com/problems/valid-sudoku/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Hash_Table', 'Array']
  },
  {
    'id': 37,
    'title': '37. Sudoku Solver',
    'link': 'https://leetcode.com/problems/sudoku-solver/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Backtracking', 'Hash_Table']
  },
  {
    'id': 38,
    'title': '38. Count and Say',
    'link': 'https://leetcode.com/problems/count-and-say/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['String']
  },
  {
    'id': 39,
    'title': '39. Combination Sum',
    'link': 'https://leetcode.com/problems/combination-sum/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Backtracking']
  },
  {
    'id': 40,
    'title': '40. Combination Sum II',
    'link': 'https://leetcode.com/problems/combination-sum-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Backtracking']
  },
  {
    'id': 41,
    'title': '41. First Missing Positive',
    'link': 'https://leetcode.com/problems/first-missing-positive/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 42,
    'title': '42. Trapping Rain Water',
    'link': 'https://leetcode.com/problems/trapping-rain-water/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Two_Pointers', 'Stack']
  },
  {
    'id': 43,
    'title': '43. Multiply Strings',
    'link': 'https://leetcode.com/problems/multiply-strings/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Math', 'String']
  },
  {
    'id': 44,
    'title': '44. Wildcard Matching',
    'link': 'https://leetcode.com/problems/wildcard-matching/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming', 'Backtracking', 'Greedy']
  },
  {
    'id': 45,
    'title': '45. Jump Game II',
    'link': 'https://leetcode.com/problems/jump-game-ii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Greedy']
  },
  {
    'id': 46,
    'title': '46. Permutations',
    'link': 'https://leetcode.com/problems/permutations/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Backtracking']
  },
  {
    'id': 47,
    'title': '47. Permutations II',
    'link': 'https://leetcode.com/problems/permutations-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Backtracking']
  },
  {
    'id': 48,
    'title': '48. Rotate Image',
    'link': 'https://leetcode.com/problems/rotate-image/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 49,
    'title': '49. Group Anagrams',
    'link': 'https://leetcode.com/problems/group-anagrams/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Hash_Table', 'String']
  },
  {
    'id': 50,
    'title': '50. Pow(x, n)',
    'link': 'https://leetcode.com/problems/powx-n/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Math', 'Binary_Search']
  },
  {
    'id': 51,
    'title': '51. N-Queens',
    'link': 'https://leetcode.com/problems/n-queens/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Backtracking']
  },
  {
    'id': 52,
    'title': '52. N-Queens II',
    'link': 'https://leetcode.com/problems/n-queens-ii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Backtracking']
  },
  {
    'id': 53,
    'title': '53. Maximum Subarray',
    'link': 'https://leetcode.com/problems/maximum-subarray/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Divide and Conquer', 'Dynamic_Programming']
  },
  {
    'id': 54,
    'title': '54. Spiral Matrix',
    'link': 'https://leetcode.com/problems/spiral-matrix/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 55,
    'title': '55. Jump Game',
    'link': 'https://leetcode.com/problems/jump-game/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Greedy']
  },
  {
    'id': 56,
    'title': '56. Merge Intervals',
    'link': 'https://leetcode.com/problems/merge-intervals/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Sort']
  },
  {
    'id': 57,
    'title': '57. Insert Interval',
    'link': 'https://leetcode.com/problems/insert-interval/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Sort']
  },
  {
    'id': 58,
    'title': '58. Length of Last Word',
    'link': 'https://leetcode.com/problems/length-of-last-word/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['String']
  },
  {
    'id': 59,
    'title': '59. Spiral Matrix II',
    'link': 'https://leetcode.com/problems/spiral-matrix-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 60,
    'title': '60. Permutation Sequence',
    'link': 'https://leetcode.com/problems/permutation-sequence/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Backtracking', 'Math']
  },
  {
    'id': 61,
    'title': '61. Rotate List',
    'link': 'https://leetcode.com/problems/rotate-list/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List', 'Two_Pointers']
  },
  {
    'id': 62,
    'title': '62. Unique Paths',
    'link': 'https://leetcode.com/problems/unique-paths/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 63,
    'title': '63. Unique Paths II',
    'link': 'https://leetcode.com/problems/unique-paths-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 64,
    'title': '64. Minimum Path Sum',
    'link': 'https://leetcode.com/problems/minimum-path-sum/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 65,
    'title': '65. Valid Number',
    'link': 'https://leetcode.com/problems/valid-number/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Math', 'String']
  },
  {
    'id': 66,
    'title': '66. Plus One',
    'link': 'https://leetcode.com/problems/plus-one/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Math']
  },
  {
    'id': 67,
    'title': '67. Add Binary',
    'link': 'https://leetcode.com/problems/add-binary/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Math', 'String']
  },
  {
    'id': 68,
    'title': '68. Text Justification',
    'link': 'https://leetcode.com/problems/text-justification/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String']
  },
  {
    'id': 69,
    'title': '69. Sqrt(x)',
    'link': 'https://leetcode.com/problems/sqrtx/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Binary_Search', 'Math']
  },
  {
    'id': 70,
    'title': '70. Climbing Stairs',
    'link': 'https://leetcode.com/problems/climbing-stairs/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Dynamic_Programming']
  },
  {
    'id': 71,
    'title': '71. Simplify Path',
    'link': 'https://leetcode.com/problems/simplify-path/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Stack', 'String']
  },
  {
    'id': 72,
    'title': '72. Edit Distance',
    'link': 'https://leetcode.com/problems/edit-distance/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming']
  },
  {
    'id': 73,
    'title': '73. Set Matrix Zeroes',
    'link': 'https://leetcode.com/problems/set-matrix-zeroes/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 74,
    'title': '74. Search a 2D Matrix',
    'link': 'https://leetcode.com/problems/search-a-2d-matrix/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 75,
    'title': '75. Sort Colors',
    'link': 'https://leetcode.com/problems/sort-colors/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Two_Pointers', 'Sort']
  },
  {
    'id': 76,
    'title': '76. Minimum Window Substring',
    'link': 'https://leetcode.com/problems/minimum-window-substring/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Hash_Table', 'Two_Pointers', 'String', 'Sliding_Window']
  },
  {
    'id': 77,
    'title': '77. Combinations',
    'link': 'https://leetcode.com/problems/combinations/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Backtracking']
  },
  {
    'id': 78,
    'title': '78. Subsets',
    'link': 'https://leetcode.com/problems/subsets/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Backtracking', 'Bit Manipulation']
  },
  {
    'id': 79,
    'title': '79. Word Search',
    'link': 'https://leetcode.com/problems/word-search/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Backtracking']
  },
  {
    'id': 80,
    'title': '80. Remove Duplicates from Sorted Array II',
    'link': 'https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Two_Pointers']
  },
  {
    'id': 81,
    'title': '81. Search in Rotated Sorted Array II',
    'link': 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 82,
    'title': '82. Remove Duplicates from Sorted List II',
    'link': 'https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 83,
    'title': '83. Remove Duplicates from Sorted List',
    'link': 'https://leetcode.com/problems/remove-duplicates-from-sorted-list/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 84,
    'title': '84. Largest Rectangle in Histogram',
    'link': 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Stack']
  },
  {
    'id': 85,
    'title': '85. Maximal Rectangle',
    'link': 'https://leetcode.com/problems/maximal-rectangle/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Hash_Table', 'Stack', 'Dynamic_Programming']
  },
  {
    'id': 86,
    'title': '86. Partition List',
    'link': 'https://leetcode.com/problems/partition-list/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List', 'Two_Pointers']
  },
  {
    'id': 87,
    'title': '87. Scramble String',
    'link': 'https://leetcode.com/problems/scramble-string/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming', 'Backtracking']
  },
  {
    'id': 88,
    'title': '88. Merge Sorted Array',
    'link': 'https://leetcode.com/problems/merge-sorted-array/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Two_Pointers']
  },
  {
    'id': 89,
    'title': '89. Gray Code',
    'link': 'https://leetcode.com/problems/gray-code/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Backtracking', 'Bit Manipulation']
  },
  {
    'id': 90,
    'title': '90. Subsets II',
    'link': 'https://leetcode.com/problems/subsets-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Backtracking', 'Bit Manipulation']
  },
  {
    'id': 91,
    'title': '91. Decode Ways',
    'link': 'https://leetcode.com/problems/decode-ways/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming']
  },
  {
    'id': 92,
    'title': '92. Reverse Linked_List II',
    'link': 'https://leetcode.com/problems/reverse-linked-list-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 93,
    'title': '93. Restore IP Addresses',
    'link': 'https://leetcode.com/problems/restore-ip-addresses/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String', 'Backtracking']
  },
  {
    'id': 94,
    'title': '94. Binary Tree Inorder Traversal',
    'link': 'https://leetcode.com/problems/binary-tree-inorder-traversal/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Hash_Table', 'Stack', 'Tree']
  },
  {
    'id': 95,
    'title': '95. Unique Binary_Search Trees II',
    'link': 'https://leetcode.com/problems/unique-binary-search-trees-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Dynamic_Programming']
  },
  {
    'id': 96,
    'title': '96. Unique Binary_Search Trees',
    'link': 'https://leetcode.com/problems/unique-binary-search-trees/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Dynamic_Programming']
  },
  {
    'id': 97,
    'title': '97. Interleaving String',
    'link': 'https://leetcode.com/problems/interleaving-string/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming']
  },
  {
    'id': 98,
    'title': '98. Validate Binary_Search Tree',
    'link': 'https://leetcode.com/problems/validate-binary-search-tree/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 99,
    'title': '99. Recover Binary_Search Tree',
    'link': 'https://leetcode.com/problems/recover-binary-search-tree/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 100,
    'title': '100. Same Tree',
    'link': 'https://leetcode.com/problems/same-tree/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 101,
    'title': '11. Symmetric Tree',
    'link': 'https://leetcode.com/problems/symmetric-tree/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search', 'Breadth-first Search']
  },
  {
    'id': 102,
    'title': '12. Binary Tree Level Order Traversal',
    'link': 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Breadth-first Search']
  },
  {
    'id': 103,
    'title': '103. Binary Tree Zigzag Level Order Traversal',
    'link': 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Stack', 'Breadth-first Search']
  },
  {
    'id': 104,
    'title': '104. Maximum Depth of Binary Tree',
    'link': 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 105,
    'title': '105. Construct Binary Tree from Preorder and Inorder Traversal',
    'link': 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Tree', 'Depth-first Search']
  },
  {
    'id': 106,
    'title': '106. Construct Binary Tree from Inorder and Postorder Traversal',
    'link': 'https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Tree', 'Depth-first Search']
  },
  {
    'id': 107,
    'title': '107. Binary Tree Level Order Traversal II',
    'link': 'https://leetcode.com/problems/binary-tree-level-order-traversal-ii/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Tree', 'Breadth-first Search']
  },
  {
    'id': 108,
    'title': '108. Convert Sorted Array to Binary_Search Tree',
    'link': 'https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Tree', 'Depth-first Search']
  },
  {
    'id': 109,
    'title': '109. Convert Sorted List to Binary_Search Tree',
    'link': 'https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List', 'Tree', 'Depth-first Search']
  },
  {
    'id': 110,
    'title': '110. Balanced Binary Tree',
    'link': 'https://leetcode.com/problems/balanced-binary-tree/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 111,
    'title': '111. Minimum Depth of Binary Tree',
    'link': 'https://leetcode.com/problems/minimum-depth-of-binary-tree/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search', 'Breadth-first Search']
  },
  {
    'id': 112,
    'title': '112. Path Sum',
    'link': 'https://leetcode.com/problems/path-sum/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 113,
    'title': '113. Path Sum II',
    'link': 'https://leetcode.com/problems/path-sum-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 114,
    'title': '114. Flatten Binary Tree to Linked_List',
    'link': 'https://leetcode.com/problems/flatten-binary-tree-to-linked-list/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 115,
    'title': '115. Distinct Subsequences',
    'link': 'https://leetcode.com/problems/distinct-subsequences/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming']
  },
  {
    'id': 116,
    'title': '116. Populating Next Right Pointers in Each Node',
    'link': 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search', 'Breadth-first Search']
  },
  {
    'id': 117,
    'title': '117. Populating Next Right Pointers in Each Node II',
    'link': 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search', 'Breadth-first Search']
  },
  {
    'id': 118,
    'title': '118. Pascal\'s Triangle',
    'link': 'https://leetcode.com/problems/pascals-triangle/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 119,
    'title': '119. Pascal\'s Triangle II',
    'link': 'https://leetcode.com/problems/pascals-triangle-ii/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 120,
    'title': '120. Triangle',
    'link': 'https://leetcode.com/problems/triangle/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 121,
    'title': '121. Best Time to Buy and Sell Stock',
    'link': 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 122,
    'title': '122. Best Time to Buy and Sell Stock II',
    'link': 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Array', 'Greedy']
  },
  {
    'id': 123,
    'title': '123. Best Time to Buy and Sell Stock III',
    'link': 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 124,
    'title': '124. Binary Tree Maximum Path Sum',
    'link': 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 125,
    'title': '125. Valid Palindrome',
    'link': 'https://leetcode.com/problems/valid-palindrome/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Two_Pointers', 'String']
  },
  {
    'id': 126,
    'title': '126. Word Ladder II',
    'link': 'https://leetcode.com/problems/word-ladder-ii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 127,
    'title': '127. Word Ladder',
    'link': 'https://leetcode.com/problems/word-ladder/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 128,
    'title': '128. Longest Consecutive Sequence',
    'link': 'https://leetcode.com/problems/longest-consecutive-sequence/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Union Find']
  },
  {
    'id': 129,
    'title': '129. Sum Root to Leaf Numbers',
    'link': 'https://leetcode.com/problems/sum-root-to-leaf-numbers/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search']
  },
  {
    'id': 130,
    'title': '130. Surrounded Regions',
    'link': 'https://leetcode.com/problems/surrounded-regions/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Depth-first Search', 'Breadth-first Search', 'Union Find']
  },
  {
    'id': 131,
    'title': '131. Palindrome Partitioning',
    'link': 'https://leetcode.com/problems/palindrome-partitioning/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String', 'Backtracking']
  },
  {
    'id': 132,
    'title': '132. Palindrome Partitioning II',
    'link': 'https://leetcode.com/problems/palindrome-partitioning-ii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Dynamic_Programming']
  },
  {
    'id': 133,
    'title': '133. Clone Graph',
    'link': 'https://leetcode.com/problems/clone-graph/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Depth-first Search', 'Breadth-first Search', 'Graph']
  },
  {
    'id': 134,
    'title': '134. Gas Station',
    'link': 'https://leetcode.com/problems/gas-station/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Greedy']
  },
  {
    'id': 135,
    'title': '135. Candy',
    'link': 'https://leetcode.com/problems/candy/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Greedy']
  },
  {
    'id': 136,
    'title': '136. Single Number',
    'link': 'https://leetcode.com/problems/single-number/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Bit Manipulation']
  },
  {
    'id': 137,
    'title': '137. Single Number II',
    'link': 'https://leetcode.com/problems/single-number-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Bit Manipulation']
  },
  {
    'id': 138,
    'title': '138. Copy List with Random Pointer',
    'link': 'https://leetcode.com/problems/copy-list-with-random-pointer/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Hash_Table', 'Linked_List']
  },
  {
    'id': 139,
    'title': '139. Word Break',
    'link': 'https://leetcode.com/problems/word-break/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Dynamic_Programming']
  },
  {
    'id': 140,
    'title': '140. Word Break II',
    'link': 'https://leetcode.com/problems/word-break-ii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Dynamic_Programming', 'Backtracking']
  },
  {
    'id': 141,
    'title': '141. Linked_List Cycle',
    'link': 'https://leetcode.com/problems/linked-list-cycle/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Linked_List', 'Two_Pointers']
  },
  {
    'id': 142,
    'title': '142. Linked_List Cycle II',
    'link': 'https://leetcode.com/problems/linked-list-cycle-ii/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List', 'Two_Pointers']
  },
  {
    'id': 143,
    'title': '143. Reorder List',
    'link': 'https://leetcode.com/problems/reorder-list/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 144,
    'title': '144. Binary Tree Preorder Traversal',
    'link': 'https://leetcode.com/problems/binary-tree-preorder-traversal/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Stack']
  },
  {
    'id': 145,
    'title': '145. Binary Tree Postorder Traversal',
    'link': 'https://leetcode.com/problems/binary-tree-postorder-traversal/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Tree', 'Stack']
  },
  {
    'id': 146,
    'title': '146. LRU Cache',
    'link': 'https://leetcode.com/problems/lru-cache/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Design']
  },
  {
    'id': 147,
    'title': '147. Insertion Sort List',
    'link': 'https://leetcode.com/problems/insertion-sort-list/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List', 'Sort']
  },
  {
    'id': 148,
    'title': '148. Sort List',
    'link': 'https://leetcode.com/problems/sort-list/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Linked_List', 'Sort', 'Divide and Conquer']
  },
  {
    'id': 149,
    'title': '149. Max Points on a Line',
    'link': 'https://leetcode.com/problems/max-points-on-a-line/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Hash_Table', 'Math']
  },
  {
    'id': 150,
    'title': '150. Evaluate Reverse Polish Notation',
    'link': 'https://leetcode.com/problems/evaluate-reverse-polish-notation/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Stack']
  },
  {
    'id': 151,
    'title': '151. Reverse Words in a String',
    'link': 'https://leetcode.com/problems/reverse-words-in-a-string/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String']
  },
  {
    'id': 152,
    'title': '152. Maximum Product Subarray',
    'link': 'https://leetcode.com/problems/maximum-product-subarray/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Dynamic_Programming']
  },
  {
    'id': 153,
    'title': '153. Find Minimum in Rotated Sorted Array',
    'link': 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 154,
    'title': '154. Find Minimum in Rotated Sorted Array II',
    'link': 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 155,
    'title': '155. Min Stack',
    'link': 'https://leetcode.com/problems/min-stack/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Stack', 'Design']
  },
  {
    'id': 156,
    'title': '156. Binary Tree Upside Down',
    'link': 'https://leetcode.com/problems/binary-tree-upside-down/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree']
  },
  {
    'id': 157,
    'title': '157. Read N Characters Given Read4',
    'link': 'https://leetcode.com/problems/read-n-characters-given-read4/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['String', 'Two_Pointers']
  },
  {
    'id': 158,
    'title': '158. Read N Characters Given Read4 II - Call multiple times',
    'link': 'https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['String', 'Design']
  },
  {
    'id': 159,
    'title': '159. Longest Substring with At Most Two Distinct Characters',
    'link': 'https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Hash_Table', 'String', 'Two_Pointers']
  },
  {
    'id': 160,
    'title': '160. Intersection of Two Linked_Lists',
    'link': 'https://leetcode.com/problems/intersection-of-two-linked-lists/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Linked_List']
  },
  {
    'id': 161,
    'title': '161. One Edit Distance',
    'link': 'https://leetcode.com/problems/one-edit-distance/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String']
  },
  {
    'id': 162,
    'title': '162. Find Peak Element',
    'link': 'https://leetcode.com/problems/find-peak-element/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array', 'Binary_Search']
  },
  {
    'id': 163,
    'title': '163. Missing Ranges',
    'link': 'https://leetcode.com/problems/missing-ranges/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Array']
  },
  {
    'id': 164,
    'title': '164. Maximum Gap',
    'link': 'https://leetcode.com/problems/maximum-gap/',
    'difficulty': 'Hard',
    'solved': false,
    'tags': ['Sort']
  },
  {
    'id': 165,
    'title': '165. Compare Version Numbers',
    'link': 'https://leetcode.com/problems/compare-version-numbers/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['String']
  },

  {
    'id': 197,
    'title': '197. Rising Temperature',
    'link': 'https://leetcode.com/problems/rising-temperature/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['SQL']
  },
  {
    'id': 198,
    'title': '198. House Robber',
    'link': 'https://leetcode.com/problems/house-robber/',
    'difficulty': 'Easy',
    'solved': false,
    'tags': ['Dynamic_Programming']
  },
  {
    'id': 199,
    'title': '199. Binary Tree Right Side View',
    'link': 'https://leetcode.com/problems/binary-tree-right-side-view/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Tree', 'Depth-first Search', 'Breadth-first Search']
  },
  {
    'id': 200,
    'title': '200. Number of Islands',
    'link': 'https://leetcode.com/problems/number-of-islands/',
    'difficulty': 'Medium',
    'solved': false,
    'tags': ['Graph', 'Depth-first Search', 'Breadth-first Search', 'Union Find']
  },
  ]

// Problem numbers are the LeetCode numbers; the table title for #10 was mistyped as "1.".
export const leetCodeData: LeetCodeProblem[] = rawLeetCodeData.map((p) =>
  p.id === 10 ? { ...p, title: '10. Regular Expression Matching' } : p
);
