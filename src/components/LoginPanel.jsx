import useUserStore from "../store/userStore";

const LoginPanel = () => {
  const { username, isLoggedin, login, logout } = useUserStore();

  return (
    <div>
      {isLoggedin ? (
        <>
          <p>환영합니다, {username}님</p>
          <button onClick={logout}>로그아웃</button>
        </>
      ) : (
        <>
          <button onClick={() => login("jongkeun")}>로그인</button>
        </>
      )}
    </div>
  );
};

export default LoginPanel;
