class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    searchRange(nums, target) {
        const first = this.findBoundary(nums, target, true);
        if(first === -1)
            return [-1,-1];
        const last = this.findBoundary(nums, target, false);
        return [first, last];
    }

    findBoundary(nums, target, isFirst){
        let low = 0;
        let high = nums.length - 1;
        let result = -1;

        while(low <= high){
            const mid = low + Math.floor((high - low)/2);
            if(nums[mid] === target){
                result = mid;
                if(isFirst){
                    high = mid - 1;
                }
                else{
                    low = mid + 1;
                }
            }
            else if(nums[mid] < target){
                low = mid + 1;
            }
            else{
                high = mid - 1;
            }
        }
        return result;
    }
}