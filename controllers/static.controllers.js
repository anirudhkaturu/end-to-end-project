function homePage(req, res) {
    return res.render("index");
}

function signupPage(req, res) {
    return res.render("signup");
}

function loginPage(req, res) {
    return res.render("login");
}

function todoPage(req, res) {
    res.render("todo", { user: req.user });
}

export {
    homePage,
    signupPage,
    loginPage,
    todoPage
}
