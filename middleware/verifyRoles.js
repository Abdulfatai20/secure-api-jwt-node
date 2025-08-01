// const verifyRoles = (...allowedRoles) => {
//   //rest operator is used in this line  //spread operator is used under
//   return (req, res, next) => {
//     if (!req?.roles) return res.sendStatus(401);
//     const rolesArray = [...allowedRoles];
//     console.log(rolesArray);
//     console.log(req.roles);
//     const result = req.roles.map(role => rolesArray.includes(role)).find(val => val === true);
//     if(!result) return res.sendStatus(401);
//     next();
//   };
// };

// module.exports = verifyRoles;

const verifyRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req?.roles) return res.sendStatus(401);
    
    const rolesArray = [...allowedRoles];
    const userRoles = Object.values(req.roles); // fix here

    console.log("Allowed roles:", rolesArray);
    console.log("User roles:", userRoles);

    const result = userRoles.some(role => rolesArray.includes(role)); // simplified and correct

    if (!result) return res.sendStatus(401);
    next();
  };
};

module.exports = verifyRoles;
