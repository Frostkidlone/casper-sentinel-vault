use odra::prelude::*;
use odra::contract_env;

mod vault;
use vault::Vault;

#[odra::module]
pub struct SentinelVault {
    vault: Vault,
}

#[odra::module]
impl SentinelVault {
    pub fn init(&mut self) {
        self.vault.init();
    }

    pub fn stake(&mut self) {
        self.vault.stake();
    }

    pub fn unstake(&mut self) {
        self.vault.unstake();
    }

    pub fn total_staked(&self) -> U512 {
        self.vault.total_staked()
    }
}
