class Solution {
    /**
     * @param {number[]} bloomDay
     * @param {number} m
     * @param {number} k
     * @return {number}
     */
    minDays(bloomDay, m, k) {
        if(bloomDay.length < m*k) return -1;

        let low = Math.min(...bloomDay);
        let high = Math.max(...bloomDay);
        let result = -1;
        while(low <= high){
            let mid = low + Math.floor((high - low)/2);
            if(this.canMakeBouquets(bloomDay,m, k, mid)){
                result = mid;
                high = mid - 1;
            }
            else{
                low = mid + 1;
            }
        }

        return result;
    }
    canMakeBouquets(bloomDay, m, k, day){
        let consecutiveFlowers = 0;
        let bouquets = 0;

        for(const bloom of bloomDay){
            if(bloom <= day){
                consecutiveFlowers++;
            }
            else{
                consecutiveFlowers = 0;
            }
            if(consecutiveFlowers === k){
                bouquets++;
                consecutiveFlowers = 0;
            }
            if(bouquets >= m){
                return true;
            }
        }
        return false;
    }

}
