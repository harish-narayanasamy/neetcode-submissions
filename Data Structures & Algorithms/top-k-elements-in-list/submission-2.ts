class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        let countMap = new Map<number,number>();

        for( const x of nums){
            if(countMap.has(x)){
                countMap.set(x,(countMap.get(x)??0)+1)
            }else{
                countMap.set(x,1)
            }
        }

        const sorted = Array.from(countMap.entries()).sort((a, b) => b[1] - a[1]);
        let results = sorted.slice(0, k).map(entry => entry[0]);

        return results
    }
}