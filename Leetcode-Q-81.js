// Search in Rotated Sorted Array II


/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */
var search = function(nums, target) {
    
    for(let arr in nums)

    if(nums[arr]==target){

        return true
    }

    return false
};


console.log(search([2,5,6,0,0,1,2],0));



