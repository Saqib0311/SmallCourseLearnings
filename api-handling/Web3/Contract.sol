// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract NameRegistry {
    // Mapping from ID to name
    mapping(uint => string) private idToName;

    // Store a name with a specific ID
    function setName(uint _id, string calldata _name) public {
        idToName[_id] = _name;
    }

    // Retrieve a name by ID
    function getName(uint _id) public view returns (string memory) {
        return idToName[_id];
    }
}