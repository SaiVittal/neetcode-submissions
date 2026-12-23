class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let low = 1;
        let high = Math.max(...piles);

        const canFinish = (speed) => {
            let hours = 0;
            for(const pile of piles){
                hours += Math.ceil(pile/speed);
            }
            if(hours > h) return false;
            return true;
        }

        while(low < high){
            let mid = low + Math.floor((high - low)/2);

            if(canFinish(mid)){
                high = mid;
            }
            else
                low = mid + 1;
        }
        return low;
    }
}
