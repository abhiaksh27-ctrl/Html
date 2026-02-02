import PropTypes from "prop-types";

function UserCard ({name,age}){
    retrun (
        <>
        <h2>Name:{name}</h2>
        <p>Age:{age}</p>
        </>
    );
}

// PropTypes Definition

UserCard.propTypes = {
    name : propTypes.string,
    age  : propTypes.number
};

export default UserCard;