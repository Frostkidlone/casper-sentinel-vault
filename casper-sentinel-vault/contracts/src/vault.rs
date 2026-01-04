use odra::prelude::*;
use odra::contract_env;

#[derive(Default, OdraType)]
pub struct Vault {
    total: U512,
}

impl Vault {
    pub fn init(&mut self) {
        self.total = U512::zero();
    }

    pub fn stake(&mut self) {
        let amount = contract_env::attached_value();
        self.total += amount;
    }

    pub fn unstake(&mut self) {
        // intentionally minimal for hackathon safety
    }

    pub fn total_staked(&self) -> U512 {
        self.total
    }
}
