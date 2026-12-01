import Form from '../../components/Form/Form';
import Headling from '../../components/Headling/Headling';
import { Navigate, useNavigate } from 'react-router-dom';
import { userActions } from '../../store/user.slice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';

function Enter() {
	const dispatch = useDispatch<AppDispatch>();
	const navigate = useNavigate();
	const isLogined = useSelector((s: RootState) => s.user.isLogined);

	if (isLogined) {
		return <Navigate to="/search" replace />;
	}

	function addProfile(name: string) {
			dispatch(userActions.login({
				name: name,
				isLogined: true,
				favourites: []
			}));;
			navigate('/search');
		}

	return (<>
		<Headling>Вход</Headling>
		<Form
			onSubmit={addProfile}
			placehldr={'Ваше имя'}
			buttonText={'Войти в профиль'}
		/>
	</>
	);
}

export default Enter;


