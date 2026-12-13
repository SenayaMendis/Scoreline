
const Keychain = {
    setGenericPassword: jest.fn().mockResolvedValue(true),
    getGenericPassword: jest.fn().mockResolvedValue(false),
    resetGenericPassword: jest.fn().mockResolvedValue(true),
};

export const setGenericPassword = Keychain.setGenericPassword;
export const getGenericPassword = Keychain.getGenericPassword;
export const resetGenericPassword = Keychain.resetGenericPassword;

export default Keychain;
