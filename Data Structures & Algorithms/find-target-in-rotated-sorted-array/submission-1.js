class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let low = 0;
        let high = nums.length - 1;

        while(low <= high){
            let mid = low + Math.floor((high - low)/2);
            if(nums[mid] === target)
                return mid;
            
            //left is sorted... i.e low...mid is sorted
            if(nums[low] <= nums[mid]){
                if(nums[low] <= target && target < nums[mid]){
                    high = mid - 1;
                }
                else{
                    low = mid + 1;
                }
            }
            //right half is sorted i.e mid+1...high is sorted
            else{
                if(nums[high] >= target && target > nums[mid]){
                    low = mid + 1;
                }
                else{
                    high = mid - 1;
                }
            }
        }
        return -1;
    }
}
