// Import các hook cần thiết từ React
import { createContext, useEffect } from 'react'; // createContext: tạo Context mới, useEffect: chạy side-effect khi component render
import { useState } from 'react'; // useState: khai báo state trong function component

// Import hàm gọi API lấy danh sách category từ file dịch vụ
import { getCategories } from '../Service/CategoryService.js'; // getCategories: hàm gọi API để lấy danh sách category

/* eslint-disable react-refresh/only-export-components */
// Dòng này tắt một rule của ESLint để không cảnh báo khi export components theo kiểu hiện tại

// Tạo một Context mới để chia sẻ dữ liệu (categories) giữa các component mà không cần truyền props qua nhiều cấp
export const AppContext = createContext(null);

// Component AppContextProvider đóng vai trò là "Provider" cho AppContext
// Các component con được bọc bởi AppContextProvider sẽ có quyền truy cập vào dữ liệu context
export const AppContextProvider = (props) => {

    // Khai báo state categories để lưu trữ danh sách danh mục sản phẩm
    // Ban đầu là mảng rỗng []
    const [categories, setCategories] = useState([]);

    // useEffect sẽ chạy một lần duy nhất khi component này được mount (vì dependency array [])
    useEffect(() => {
        // Hàm loadData dùng async/await để gọi API lấy danh sách category
        async function loadData() {
            // Gọi API getCategories() và chờ dữ liệu trả về
            const reponse = await getCategories();

            // Cập nhật state categories bằng dữ liệu lấy được từ API
            setCategories(reponse.data);
        }

        // Thực thi hàm loadData
        loadData();
    }, [])

    // contextValue là giá trị sẽ được truyền xuống các component con qua AppContext
    // Bao gồm cả dữ liệu categories và hàm setCategories để các component con có thể cập nhật
    const contextValue = {
        categories,
        setCategories
    }

    // Trả về AppContext.Provider, bọc xung quanh các component con (props.children)
    // Nhờ vậy, mọi component con đều có thể truy cập vào contextValue mà không cần truyền props thủ công
    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
}
