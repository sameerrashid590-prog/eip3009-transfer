// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {AuthorizedToken} from "../src/AuthorizedToken.sol";
interface SignVm {
    function addr(uint256) external returns (address);
    function sign(uint256, bytes32) external returns (uint8,bytes32,bytes32);
}
contract SignatureTest {
    SignVm constant vm = SignVm(address(uint160(uint256(keccak256("hevm cheat code")))));
    // A fixed dummy signing key used only inside the local test.
    uint256 constant TEST_KEY = 12345;
    function testSignature() public {
        address holder = vm.addr(TEST_KEY);
        AuthorizedToken token = new AuthorizedToken(holder);
        uint256 end = block.timestamp + 1 days;
        bytes32 nonce = keccak256("example");
        bytes32 hash = token.digest(holder,address(this),1 ether,0,end,nonce);
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(TEST_KEY, hash);
        token.transferWithAuthorization(holder,address(this),1 ether,0,end,nonce,v,r,s);
        require(token.balanceOf(address(this)) == 1 ether);
        try token.transferWithAuthorization(holder,address(this),1 ether,0,end,nonce,v,r,s) {
            revert("Replay accepted");
        } catch {}
    }
}
